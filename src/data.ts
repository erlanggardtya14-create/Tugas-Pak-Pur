
export interface Product {
  id: number;
  name: string;
  price: number;
  priceString: string;
  discountPrice?: number;
  image: string;
  description: string;
  category: string;
  parentCategory: string;
  brand: string;
  rating: number;
  stock: number;
  status: 'Ready' | 'Pre-order' | 'Sold Out';
  badge?: 'Best Seller' | 'New Arrival' | 'Promo' | 'Limited Edition';
  specs?: Record<string, string>;
}

export const CATEGORIES = {
  MAIN: ["PC Gaming", "Laptop Gaming", "PlayStation", "Xbox", "Nintendo Switch", "Steam Deck / ROG Ally"],
  PERIPHERALS: ["Keyboard Mechanical", "Mouse Gaming", "Headset Gaming", "Monitor Gaming", "Controller", "Mousepad", "Webcam", "Microphone"],
  COMPONENTS: ["Kartu Grafis (GPU)", "Prosesor (CPU)", "Motherboard", "RAM", "SSD / HDD", "Power Supply (PSU)", "Casing PC", "Cooling"],
  FURNITURE: ["Kursi Gaming", "Meja Gaming", "Lighting"],
  DIGITAL: ["Voucher Game", "Top-up Game", "Merchandise"]
};

// Realistic mock pricing simulation
const getPrice = (base: number) => {
  const variation = Math.random() * 0.05 - 0.025; // +/- 2.5% variation
  return Math.floor(base * (1 + variation) / 1000) * 1000;
};

export const products: Product[] = [
  // --- PERIPHERALS ---
  {
    id: 1,
    name: "Razer DeathAdder V3 Pro",
    price: getPrice(2199000),
    priceString: "Rp 2.199.000",
    discountPrice: getPrice(1999000),
    image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//112/MTA-57977076/br-m036969-02773_razer-deathadder-v3-pro-ultralight-wireless-gaming-mouse_full01.jpg",
    description: "Mouse ultra-ringan 63g dengan sensor optik 30K yang paling akurat di kelasnya.",
    category: "Mouse Gaming",
    parentCategory: "Periferal & Aksesoris",
    brand: "Razer",
    rating: 4.9,
    stock: 12,
    status: 'Ready',
    badge: 'Best Seller',
    specs: { "Sensor": "Focus Pro 30K", "Weight": "63g", "Battery": "90 Hours" }
  },
  {
    id: 2,
    name: "Logitech G Pro X TKL",
    price: getPrice(1850000),
    priceString: "Rp 1.850.000",
    image: "https://down-id.img.susercontent.com/file/id-11134207-7r98t-llbn9ul208fw9a",
    description: "Keyboard mechanical legendaris dengan switch GX Brown dan desain TKL yang efisien.",
    category: "Keyboard Mechanical",
    parentCategory: "Periferal & Aksesoris",
    brand: "Logitech",
    rating: 4.8,
    stock: 5,
    status: 'Ready',
    badge: 'New Arrival'
  },
  {
    id: 3,
    name: "SteelSeries Arctis Nova 7",
    price: getPrice(2750000),
    priceString: "Rp 2.750.000",
    image: "https://images.ctfassets.net/hmm5mo4qf4mf/2yt5bxGCEbi0Wym2AHqWAQ/c5603bd4ed02257fc86036e15271da62/arctis_nova_7_wl_gen_2_black_pdp_img_buy_01.png?fm=webp&q=90&fit=scale&w=1920",
    description: "Headset wireless multi-platform dengan audio spasial 360 derajat.",
    category: "Headset Gaming",
    parentCategory: "Periferal & Aksesoris",
    brand: "SteelSeries",
    rating: 4.7,
    stock: 8,
    status: 'Ready'
  },
  // --- MAIN DEVICES ---
  {
    id: 10,
    name: "ASUS ROG Zephyrus G14 (2024)",
    price: getPrice(28999000),
    priceString: "Rp 28.999.000",
    image: "https://m.media-amazon.com/images/I/61SEuRLdrYL._AC_UF894,1000_QL80_.jpg",
    description: "Laptop gaming ultra-portable dengan layar OLED dan RTX 4070.",
    category: "Laptop Gaming",
    parentCategory: "Perangkat Utama",
    brand: "ASUS ROG",
    rating: 4.9,
    stock: 3,
    status: 'Ready',
    badge: 'Limited Edition'
  },
  {
    id: 11,
    name: "PlayStation 5 Slim Edition",
    price: getPrice(7499000),
    priceString: "Rp 7.499.000",
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=800",
    description: "Konsol generasi terbaru dari Sony dengan desain lebih ramping.",
    category: "PlayStation",
    parentCategory: "Perangkat Utama",
    brand: "Sony",
    rating: 4.8,
    stock: 20,
    status: 'Ready',
    badge: 'Best Seller'
  },
  {
    id: 12,
    name: "ROG Ally X",
    price: getPrice(13999000),
    priceString: "Rp 13.999.000",
    image: "https://dhiar.com/wp-content/uploads/2024/06/Asus-ROG-Ally-X-launch-1200x675_dhiarcom3.jpg",
    description: "Handheld gaming PC terkuat dengan baterai 80Wh.",
    category: "Steam Deck / ROG Ally",
    parentCategory: "Perangkat Utama",
    brand: "ASUS ROG",
    rating: 4.7,
    stock: 10,
    status: 'Pre-order'
  },
  // --- COMPONENTS ---
  {
    id: 20,
    name: "NVIDIA GeForce RTX 4090",
    price: getPrice(32500000),
    priceString: "Rp 32.500.000",
    image: "https://storage-asset.msi.com/global/picture/product/product_1665552671c76199be0956de9b63d7e35b33b91acb.webp",
    description: "Kartu grafis tercepat di dunia untuk gaming 4K maksimal.",
    category: "Kartu Grafis (GPU)",
    parentCategory: "Komponen Internal",
    brand: "NVIDIA",
    rating: 5.0,
    stock: 2,
    status: 'Ready',
    badge: 'Limited Edition'
  },
  {
    id: 21,
    name: "Intel Core i9-14900K",
    price: getPrice(9450000),
    priceString: "Rp 9.450.000",
    image: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/8ea99b3951624d36be07868f576d81ae~tplv-aphluv4xwc-resize-jpeg:700:0.jpeg",
    description: "Prosesor desktop terkencang untuk gaming dan multitasking.",
    category: "Prosesor (CPU)",
    parentCategory: "Komponen Internal",
    brand: "Intel",
    rating: 4.8,
    stock: 15,
    status: 'Ready'
  },
  // --- FURNITURE ---
  {
    id: 30,
    name: "Secretlab TITAN Evo Lite",
    price: getPrice(6200000),
    priceString: "Rp 6.200.000",
    image: "https://m.media-amazon.com/images/I/41UZRUxHa4L.jpg",
    description: "Versi ekonomis dari kursi gaming terbaik dunia.",
    category: "Kursi Gaming",
    parentCategory: "Furniture & Setup",
    brand: "Secretlab",
    rating: 4.9,
    stock: 7,
    status: 'Ready',
    badge: 'Promo'
  },
  // --- DIGITAL ---
  {
    id: 40,
    name: "Steam Wallet Rp 250.000",
    price: getPrice(265000),
    priceString: "Rp 265.000",
    image: "https://id-live-01.slatic.net/p/a2093b10c7a970e2e4377c095325a8ee.png",
    description: "Voucher Steam Wallet Indonesia nominal 500k.",
    category: "Voucher Game",
    parentCategory: "Produk Digital & Merchandise",
    brand: "Steam",
    rating: 5.0,
    stock: 1000,
    status: 'Ready'
  }
];
