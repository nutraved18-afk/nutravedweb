import { Product } from '../models/product.model';

export const PRODUCTS: Product[] = [
  {
    id: 'cow-ghee',
    name: 'गायीचे तूप',
    englishName: 'Pure Desi Cow Ghee',
    category: 'Pure Ghee',
    description: '100% pure and traditional Bilona method cow ghee.',
    image: 'https://images.unsplash.com/photo-1589985107050-d790d9845d47?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['500ml', '1ltr'],
    priceList: [
      { size: '500ml', price: 400 },
      { size: '1ltr', price: 800 }
    ]
  },
  {
    id: 'jaggery-cubes',
    name: 'नैसर्गिक गुळ क्यूब्स',
    englishName: 'Natural Jaggery Cubes',
    category: 'Natural Sweeteners',
    description: 'Chemical-free natural jaggery in easy-to-use cubes.',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['250gm', '500gm', '1kg'],
    priceList: [
      { size: '250gm', price: 60 },
      { size: '500gm', price: 110 },
      { size: '1kg', price: 200 }
    ]
  },
  {
    id: 'jaggery-bricks',
    name: 'गुळ ढेप',
    englishName: 'Jaggery Bricks',
    category: 'Natural Sweeteners',
    description: 'Unrefined traditional jaggery brick block.',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['1kg'],
    priceList: [{ size: '1kg', price: 130 }]
  },
  {
    id: 'jaggery-powder',
    name: 'गुळ पावडर',
    englishName: 'Jaggery Powder',
    category: 'Natural Sweeteners',
    description: 'Pure, organic natural jaggery powder for daily use.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['1kg'],
    priceList: [{ size: '1kg', price: 150 }]
  },
  {
    id: 'limbu-lonche',
    name: 'लिंबू क्रश लोणचे',
    englishName: 'Limbu Crush Lonche',
    category: 'Pickles & Relishes',
    description: 'Tangy and sweet homemade lemon crush pickle.',
    image: 'https://images.unsplash.com/photo-1534483509719-3feaee7c30da?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['300gm'],
    priceList: [{ size: '300gm', price: 120 }]
  },
  {
    id: 'kala-masala',
    name: 'काळा मसाला',
    englishName: 'Kala Masala',
    category: 'Authentic Spices',
    description: 'Traditional Maharashtrian roasted black spice mix.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['100gm', '250gm'],
    priceList: [
      { size: '100gm', price: 80 },
      { size: '250gm', price: 200 }
    ]
  },
  {
    id: 'garam-masala',
    name: 'गरम मसाला',
    englishName: 'Garam Masala',
    category: 'Authentic Spices',
    description: 'Aromatic blend of premium ground whole spices.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['100gm', '250gm'],
    priceList: [
      { size: '100gm', price: 60 },
      { size: '250gm', price: 150 }
    ]
  },
  {
    id: 'lal-masala',
    name: 'लाल मसाला',
    englishName: 'Lal Masala',
    category: 'Authentic Spices',
    description: 'Rich red chilli blend for flavorful gravies.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['100gm', '250gm'],
    priceList: [
      { size: '100gm', price: 60 },
      { size: '250gm', price: 150 }
    ]
  },
  {
    id: 'turmeric-powder',
    name: 'हळद पावडर',
    englishName: 'Turmeric Powder (Haldi)',
    category: 'Authentic Spices',
    description: 'Pure immunity-boosting golden turmeric powder.',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['100gm', '250gm'],
    priceList: [
      { size: '100gm', price: 40 },
      { size: '250gm', price: 150 }
    ]
  },
  {
    id: 'coriander-powder',
    name: 'धना पावडर',
    englishName: 'Coriander Powder (Dhana)',
    category: 'Authentic Spices',
    description: 'Freshly ground fragrant coriander seed powder.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['100gm', '250gm'],
    priceList: [
      { size: '100gm', price: 30 },
      { size: '250gm', price: 75 }
    ]
  },
  {
    id: 'biryani-masala',
    name: 'बीरयानी मसाला',
    englishName: 'Biryani Masala',
    category: 'Specialty Masalas',
    description: 'Chef grade aromatic biryani spice mixture.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['50gm', '100gm'],
    priceList: [
      { size: '50gm', price: 50 },
      { size: '100gm', price: 100 }
    ]
  },
  {
    id: 'chicken-masala',
    name: 'चिकन मसाला',
    englishName: 'Chicken Masala',
    category: 'Specialty Masalas',
    description: 'Savory blend tailored for curry chicken dishes.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['50gm', '100gm'],
    priceList: [
      { size: '50gm', price: 30 },
      { size: '100gm', price: 60 }
    ]
  },
  {
    id: 'kanda-lasun-masala',
    name: 'कांदा लसूण मसाला',
    englishName: 'Kanda Lasun Masala',
    category: 'Specialty Masalas',
    description: 'Classic Maharashtrian onion garlic spiced blend.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['100gm', '200gm'],
    priceList: [
      { size: '100gm', price: 50 },
      { size: '200gm', price: 100 }
    ]
  },
  {
    id: 'kashmiri-tarang-masala',
    name: 'काश्मिरी तरंग मसाला',
    englishName: 'Kashmiri Tarang Masala',
    category: 'Specialty Masalas',
    description: 'Vibrant red Kashmiri chili blend with mild heat.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['100gm', '250gm'],
    priceList: [
      { size: '100gm', price: 70 },
      { size: '250gm', price: 170 }
    ]
  },
  {
    id: 'tea-masala',
    name: 'चहा मसाला',
    englishName: 'Tea Masala',
    category: 'Specialty Masalas',
    description: 'Aromatic cardamom & spice blend for authentic chai.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['50gm', '100gm'],
    priceList: [
      { size: '50gm', price: 50 },
      { size: '100gm', price: 100 }
    ]
  },
  {
    id: 'mutton-masala',
    name: 'मटण मसाला',
    englishName: 'Mutton Masala',
    category: 'Specialty Masalas',
    description: 'Rich roasted spice blend for traditional mutton gravy.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    availableSizes: ['50gm', '100gm'],
    priceList: [
      { size: '50gm', price: 40 },
      { size: '100gm', price: 80 }
    ]
  }
];