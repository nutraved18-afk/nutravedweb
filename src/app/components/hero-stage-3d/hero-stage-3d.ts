import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  NgZone,
  OnDestroy,
  Output,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import gsap from 'gsap';
import type * as T from 'three';
import { Product } from '../../models/product.model';

const CARD_W = 1.7;
const CARD_H = 2.125; // 4:5, same ratio as the product cards
const TEX_W = 512;
const TEX_H = 640;

interface Card {
  mesh: T.Mesh;
  tex: T.CanvasTexture;
}
interface Leaf {
  mesh: T.Mesh;
  base: T.Vector3;
  speed: number;
  phase: number;
}

/**
 * Hero product stage.
 *  - Capable desktops (WebGL2, ≥900px, ≥4 cores/GB, no reduced-motion / data-saver): a Three.js depth carousel of the
 *    REAL pack photos (unaltered, only cropped to 4:5) with a few drifting curry leaves. Three.js is loaded on demand.
 *  - Everything else: a static photo card with the same controls, so phones never pay for WebGL.
 */
@Component({
  selector: 'app-hero-stage-3d',
  standalone: true,
  templateUrl: './hero-stage-3d.html',
  styleUrl: './hero-stage-3d.scss',
})
export class HeroStage3d implements AfterViewInit, OnDestroy {
  @Input({ required: true }) featuredProducts: Product[] = [];
  @Output() inspectProduct = new EventEmitter<Product>();

  @ViewChild('canvasHost', { static: true }) canvasHost!: ElementRef<HTMLDivElement>;
  @ViewChild('stage', { static: true }) stage!: ElementRef<HTMLElement>;

  activeIndex = signal(0);
  ready = signal(false);

  private zone = inject(NgZone);
  private three?: typeof T;
  private renderer?: T.WebGLRenderer;
  private scene?: T.Scene;
  private camera?: T.PerspectiveCamera;
  private group?: T.Group;
  private cards: Card[] = [];
  private leaves: Leaf[] = [];
  private disposables: { dispose(): void }[] = [];
  private cursor = { v: 0 };
  private pointer = { x: 0, y: 0, cx: 0, cy: 0 };
  private raf = 0;
  private visible = true;
  private destroyed = false;
  private observers: { disconnect(): void }[] = [];
  private downAt = { x: 0, y: 0 };
  private clock = 0;

  get activeProduct(): Product | undefined {
    return this.featuredProducts[this.activeIndex()];
  }

  ngAfterViewInit(): void {
    if (!this.canUse3D()) return;
    this.zone.runOutsideAngular(() => void this.init3D().catch(() => this.teardown()));
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.teardown();
  }

  select(index: number): void {
    const n = this.featuredProducts.length;
    if (!n) return;
    const next = ((index % n) + n) % n;
    if (next === this.activeIndex()) return;
    this.activeIndex.set(next);

    if (this.cards.length) {
      // shortest way round the ring
      const half = n / 2;
      const d = ((((next - this.cursor.v) % n) + n + half) % n) - half;
      gsap.to(this.cursor, {
        v: this.cursor.v + d,
        duration: 1.05,
        ease: 'power3.inOut',
        overwrite: true,
      });
    } else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const img = this.stage.nativeElement.querySelector('.stage__photo');
      if (img)
        gsap.fromTo(
          img,
          { autoAlpha: 0, y: 14, scale: 0.98 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out' },
        );
    }
  }

  step(dir: 1 | -1): void {
    this.select(this.activeIndex() + dir);
  }

  openActiveProduct(): void {
    const product = this.activeProduct;
    if (product) this.inspectProduct.emit(product);
  }

  onPointerMove(event: PointerEvent): void {
    if (!this.cards.length || event.pointerType === 'touch') return;
    const r = this.stage.nativeElement.getBoundingClientRect();
    this.pointer.x = ((event.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1;
    this.pointer.y = ((event.clientY - r.top) / Math.max(r.height, 1)) * 2 - 1;
  }

  onPointerLeave(): void {
    this.pointer.x = this.pointer.y = 0;
  }

  onPointerDown(event: PointerEvent): void {
    this.downAt = { x: event.clientX, y: event.clientY };
  }

  /** Click (not drag) on a card: side cards come to the front, the front card opens Quick View. */
  onPointerUp(event: PointerEvent): void {
    if (!this.cards.length || !this.camera || !this.three) return;
    if (Math.hypot(event.clientX - this.downAt.x, event.clientY - this.downAt.y) > 8) return;
    const r = this.canvasHost.nativeElement.getBoundingClientRect();
    const ndc = new this.three.Vector2(
      ((event.clientX - r.left) / r.width) * 2 - 1,
      -(((event.clientY - r.top) / r.height) * 2 - 1),
    );
    const ray = new this.three.Raycaster();
    ray.setFromCamera(ndc, this.camera);
    const hit = ray.intersectObjects(
      this.cards.map((c) => c.mesh),
      false,
    )[0];
    if (!hit) return;
    const i = this.cards.findIndex((c) => c.mesh === hit.object);
    this.zone.run(() => (i === this.activeIndex() ? this.openActiveProduct() : this.select(i)));
  }

  /* ───────────────────────── 3D ───────────────────────── */

  private canUse3D(): boolean {
    if (typeof window === 'undefined' || !this.featuredProducts.length) return false;
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (!window.matchMedia('(min-width: 900px)').matches) return false;
    if (nav.connection?.saveData) return false;
    if ((nav.hardwareConcurrency ?? 4) < 4 || (nav.deviceMemory ?? 8) < 4) return false;
    try {
      return !!document.createElement('canvas').getContext('webgl2');
    } catch {
      return false;
    }
  }

  private async init3D(): Promise<void> {
    const THREE = (this.three = await import('three'));
    if (this.destroyed) return;

    const host = this.canvasHost.nativeElement;
    const renderer = (this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    }));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
    host.appendChild(renderer.domElement);

    const scene = (this.scene = new THREE.Scene());
    const camera = (this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50));
    const group = (this.group = new THREE.Group());
    scene.add(group);
    scene.add(new THREE.HemisphereLight(0xfff4de, 0x1b422d, 1.6));
    const sun = new THREE.DirectionalLight(0xffe2b0, 1.8);
    sun.position.set(-3, 4, 5);
    scene.add(sun);

    // rounded-corner mask shared by all cards
    const mask = document.createElement('canvas');
    mask.width = TEX_W;
    mask.height = TEX_H;
    const mctx = mask.getContext('2d')!;
    mctx.fillStyle = '#000';
    mctx.fillRect(0, 0, TEX_W, TEX_H);
    mctx.fillStyle = '#fff';
    mctx.beginPath();
    mctx.roundRect(0, 0, TEX_W, TEX_H, 36);
    mctx.fill();
    const alphaMap = new THREE.CanvasTexture(mask);
    const geo = new THREE.PlaneGeometry(CARD_W, CARD_H);
    this.disposables.push(alphaMap, geo);

    const images = await Promise.all(this.featuredProducts.map((p) => this.loadImage(p.image)));
    if (this.destroyed) return;
    images.forEach((img, i) => {
      const tex = new THREE.CanvasTexture(this.drawCard(img, this.featuredProducts[i]));
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      const mat = new THREE.MeshBasicMaterial({ map: tex, alphaMap, transparent: true });
      const mesh = new THREE.Mesh(geo, mat);
      group.add(mesh);
      this.cards.push({ mesh, tex });
      this.disposables.push(tex, mat);
    });

    this.addLeaves(THREE, group);
    this.cursor.v = this.activeIndex();

    const resize = () => this.resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting), {
      threshold: 0.01,
    });
    io.observe(host);
    this.observers.push(ro, io);
    resize();

    this.layout();
    renderer.render(scene, camera);
    this.zone.run(() => this.ready.set(true));
    gsap.from(group.position, { y: -0.6, duration: 1.2, ease: 'power3.out' });

    let last = performance.now();
    const loop = (now: number) => {
      this.raf = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!this.visible || document.hidden) return;
      this.tick(dt);
      renderer.render(scene, camera);
    };
    this.raf = requestAnimationFrame(loop);
  }

  private addLeaves(THREE: typeof T, group: T.Group): void {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.3, 0.2, 0.36, 0.66, 0, 1.05);
    shape.bezierCurveTo(-0.36, 0.66, -0.3, 0.2, 0, 0);
    const geo = new THREE.ShapeGeometry(shape, 10);
    geo.translate(0, -0.5, 0);
    this.disposables.push(geo);
    const mats = [0x2f7a52, 0x1f6a45, 0x4b9a62].map((c) => {
      const m = new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide });
      this.disposables.push(m);
      return m;
    });
    const spots: [number, number, number, number][] = [
      [-2.45, 1.55, 0.9, 0.55],
      [2.4, 1.85, -0.6, 0.45],
      [-2.2, -1.5, 1.1, 0.6],
      [2.5, -1.45, 0.7, 0.5],
      [0.3, 2.35, -1.3, 0.4],
      [-0.5, -2.3, 0.3, 0.42],
    ];
    spots.forEach(([x, y, z, s], i) => {
      const mesh = new THREE.Mesh(geo, mats[i % mats.length]);
      mesh.position.set(x, y, z);
      mesh.scale.setScalar(s);
      mesh.rotation.z = i * 1.3;
      group.add(mesh);
      this.leaves.push({
        mesh,
        base: mesh.position.clone(),
        speed: 0.4 + (i % 3) * 0.15,
        phase: i * 1.7,
      });
    });
  }

  private layout(): void {
    const n = this.cards.length;
    const half = n / 2;
    this.cards.forEach((c, i) => {
      const d = ((((i - this.cursor.v) % n) + n + half) % n) - half;
      const a = Math.abs(d);
      c.mesh.position.set(d * 1.38, 0, -a * 0.95);
      c.mesh.rotation.y = -d * 0.3;
      c.mesh.scale.setScalar(1.14 - Math.min(a, 1.6) * 0.17);
      (c.mesh.material as T.MeshBasicMaterial).opacity = 1 - Math.min(a, 2) * 0.3;
      c.mesh.renderOrder = Math.round(10 - a * 2);
    });
  }

  private tick(dt: number): void {
    this.clock += dt;
    const g = this.group!;
    this.layout();
    this.pointer.cx += (this.pointer.x - this.pointer.cx) * Math.min(dt * 4, 1);
    this.pointer.cy += (this.pointer.y - this.pointer.cy) * Math.min(dt * 4, 1);
    g.rotation.y = this.pointer.cx * 0.22;
    g.rotation.x = this.pointer.cy * 0.1;
    this.cards.forEach((c, i) => {
      c.mesh.position.y += Math.sin(this.clock * 0.9 + i) * 0.045;
    });
    this.leaves.forEach((l) => {
      l.mesh.position.y = l.base.y + Math.sin(this.clock * l.speed + l.phase) * 0.14;
      l.mesh.position.x = l.base.x + Math.cos(this.clock * l.speed * 0.7 + l.phase) * 0.08;
      l.mesh.rotation.y = Math.sin(this.clock * l.speed * 0.8 + l.phase) * 0.9;
      l.mesh.rotation.z += dt * 0.12 * l.speed;
    });
  }

  private resize(): void {
    const host = this.canvasHost.nativeElement;
    const w = Math.max(host.clientWidth, 1);
    const h = Math.max(host.clientHeight, 1);
    const cam = this.camera!;
    cam.aspect = w / h;
    // always fit ~5.3 world units across and ~5.2 up, whichever is tighter
    const visH = Math.max(4.0, 4.3 / cam.aspect);
    cam.position.z = visH / (2 * Math.tan((cam.fov * Math.PI) / 360));
    cam.updateProjectionMatrix();
    this.renderer!.setSize(w, h, false);
  }

  /** Cover-fit the real photo into a 4:5 card. Never stretches; zoom only crops stray source edges. */
  private drawCard(img: HTMLImageElement, p: Product): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = TEX_W;
    c.height = TEX_H;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#f7f1e3';
    ctx.fillRect(0, 0, TEX_W, TEX_H);
    const zoom = p.imageZoom ?? 1;
    const fit = p.imageKind === 'ingredient' ? Math.min : Math.max;
    const s = fit(TEX_W / img.naturalWidth, TEX_H / img.naturalHeight) * zoom;
    const w = img.naturalWidth * s;
    const h = img.naturalHeight * s;
    ctx.drawImage(img, (TEX_W - w) / 2, zoom > 1 ? 0 : (TEX_H - h) / 2, w, h);
    return c;
  }

  private loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  private teardown(): void {
    cancelAnimationFrame(this.raf);
    gsap.killTweensOf(this.cursor);
    if (this.group) gsap.killTweensOf(this.group.position);
    this.observers.forEach((o) => o.disconnect());
    this.observers = [];
    this.disposables.forEach((d) => d.dispose());
    this.disposables = [];
    this.cards = [];
    this.leaves = [];
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.forceContextLoss();
      this.renderer.domElement.remove();
      this.renderer = undefined;
    }
    this.ready.set(false);
  }
}
