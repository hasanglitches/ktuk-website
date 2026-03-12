import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ShoppingCart, 
  Package, 
  Check, 
  Plus, 
  Minus, 
  Truck, 
  Shield, 
  Phone, 
  Mail, 
  Factory,
  Star,
  ChevronRight,
  Heart,
  Share2
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { CartDrawer } from '../components/CartDrawer';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  fullDescription: string;
  minOrder: string;
  price: number;
  tags: string[];
  color: string;
  features: string[];
  specifications: Record<string, string>;
  availableColors: string[];
  availableSizes: string[];
}

const products: Product[] = [
  // Men's Wear
  {
    id: 1,
    name: "Men's Fleece Tracksuit",
    category: "Men's Wear",
    description: "High-quality fleece tracksuit set including jacket and pants.",
    fullDescription: "Our premium men's fleece tracksuit is designed for both comfort and style. Made from high-quality polyester fleece, this tracksuit offers excellent warmth and durability. Perfect for sports, casual wear, or lounging at home. The jacket features a full zip front, side pockets, and elastic cuffs. The matching pants have an elastic waistband with drawstring and ankle cuffs for a secure fit.",
    minOrder: "50 sets",
    price: 18.99,
    tags: ["Tracksuit", "Fleece", "Sportswear"],
    color: "from-slate-100 to-slate-200",
    features: [
      "Premium quality polyester fleece",
      "Full zip jacket with side pockets",
      "Elastic waistband with drawstring",
      "Ankle cuffs for secure fit",
      "Machine washable",
      "Available in multiple sizes"
    ],
    specifications: {
      "Material": "100% Polyester Fleece",
      "Weight": "280gsm",
      "Sizes": "S, M, L, XL, XXL",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Black", "Navy", "Grey", "Charcoal"],
    availableSizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 2,
    name: "Men's Loungewear Set",
    category: "Men's Wear",
    description: "Premium fleece loungewear for ultimate comfort at home.",
    fullDescription: "Experience ultimate relaxation with our men's loungewear set. Crafted from ultra-soft fleece material, this set includes a comfortable long-sleeve top and matching bottoms. Perfect for relaxing at home, sleeping, or casual wear. The breathable fabric keeps you warm without overheating.",
    minOrder: "50 sets",
    price: 15.99,
    tags: ["Loungewear", "Fleece", "Casual"],
    color: "from-slate-100 to-slate-200",
    features: [
      "Ultra-soft fleece material",
      "Long-sleeve top with crew neck",
      "Relaxed fit bottoms",
      "Elastic waistband",
      "Breathable and warm",
      "Perfect for sleep or lounging"
    ],
    specifications: {
      "Material": "Polyester Fleece Blend",
      "Weight": "250gsm",
      "Sizes": "S, M, L, XL, XXL",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Black", "Navy", "Grey", "Burgundy"],
    availableSizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 3,
    name: "Men's Zip-Up Hoodie",
    category: "Men's Wear",
    description: "Classic zip-up fleece hoodie available in multiple colours.",
    fullDescription: "A wardrobe essential, our zip-up hoodie combines classic style with modern comfort. Made from premium fleece, it features a full front zipper, kangaroo pockets, and a drawstring hood. Perfect for layering or wearing on its own.",
    minOrder: "100 pieces",
    price: 12.99,
    tags: ["Hoodie", "Fleece", "Casual"],
    color: "from-slate-100 to-slate-200",
    features: [
      "Full front zipper",
      "Kangaroo front pocket",
      "Adjustable drawstring hood",
      "Ribbed cuffs and hem",
      "Soft brushed interior",
      "Classic fit"
    ],
    specifications: {
      "Material": "80% Cotton, 20% Polyester",
      "Weight": "300gsm",
      "Sizes": "S, M, L, XL, XXL",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Black", "Navy", "Grey", "Olive", "Burgundy"],
    availableSizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 4,
    name: "Men's Jogger Pants",
    category: "Men's Wear",
    description: "Comfortable fleece jogger pants with elastic waistband.",
    fullDescription: "Our men's jogger pants offer the perfect blend of comfort and style. Made from soft fleece material, these joggers feature an elastic waistband with drawstring, side pockets, and cuffed ankles. Ideal for workouts, casual wear, or lounging.",
    minOrder: "100 pieces",
    price: 9.99,
    tags: ["Joggers", "Pants", "Fleece"],
    color: "from-slate-100 to-slate-200",
    features: [
      "Soft fleece material",
      "Elastic waistband with drawstring",
      "Side pockets",
      "Cuffed ankles",
      "Relaxed fit",
      "Tapered leg design"
    ],
    specifications: {
      "Material": "Polyester Fleece",
      "Weight": "260gsm",
      "Sizes": "S, M, L, XL, XXL",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Black", "Navy", "Grey", "Charcoal"],
    availableSizes: ["S", "M", "L", "XL", "XXL"]
  },
  
  // Women's Wear
  {
    id: 5,
    name: "Women's Fleece Tracksuit",
    category: "Women's Wear",
    description: "Stylish and comfortable fleece tracksuit designed for women.",
    fullDescription: "Our women's fleece tracksuit combines fashion with function. The tailored fit flatters while providing comfort and warmth. The jacket features feminine styling with a fitted cut, while the pants offer a comfortable yet stylish silhouette. Perfect for workouts, running errands, or relaxing.",
    minOrder: "50 sets",
    price: 17.99,
    tags: ["Tracksuit", "Fleece", "Sportswear"],
    color: "from-rose-100 to-rose-200",
    features: [
      "Tailored feminine fit",
      "Full zip jacket",
      "Contoured design",
      "Elastic waistband",
      "Soft fleece lining",
      "Available in trendy colours"
    ],
    specifications: {
      "Material": "100% Polyester Fleece",
      "Weight": "260gsm",
      "Sizes": "XS, S, M, L, XL",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Black", "Navy", "Pink", "Lilac", "Grey"],
    availableSizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 6,
    name: "Women's Loungewear Set",
    category: "Women's Wear",
    description: "Elegant and cozy loungewear set perfect for relaxing.",
    fullDescription: "Indulge in comfort with our women's loungewear set. Designed with elegance in mind, this set features a stylish top with subtle details and comfortable bottoms. The soft fleece material feels luxurious against the skin, making it perfect for self-care days or cozy evenings.",
    minOrder: "50 sets",
    price: 14.99,
    tags: ["Loungewear", "Fleece", "Casual"],
    color: "from-rose-100 to-rose-200",
    features: [
      "Elegant feminine design",
      "Soft, luxurious fleece",
      "Relaxed fit for comfort",
      "Stylish details",
      "Breathable material",
      "Perfect for gifting"
    ],
    specifications: {
      "Material": "Polyester Fleece Blend",
      "Weight": "240gsm",
      "Sizes": "XS, S, M, L, XL",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Pink", "Lilac", "Cream", "Grey", "Navy"],
    availableSizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 7,
    name: "Women's Pullover Hoodie",
    category: "Women's Wear",
    description: "Soft pullover fleece hoodie with kangaroo pocket.",
    fullDescription: "Stay cozy in our women's pullover hoodie. Featuring a relaxed fit, soft fleece interior, and a kangaroo pocket for keeping hands warm. The pullover design makes it easy to throw on, while the drawstring hood adds extra warmth when needed.",
    minOrder: "100 pieces",
    price: 11.99,
    tags: ["Hoodie", "Fleece", "Casual"],
    color: "from-rose-100 to-rose-200",
    features: [
      "Pullover design",
      "Kangaroo front pocket",
      "Drawstring hood",
      "Soft brushed interior",
      "Ribbed cuffs and hem",
      "Relaxed fit"
    ],
    specifications: {
      "Material": "Cotton-Polyester Blend",
      "Weight": "280gsm",
      "Sizes": "XS, S, M, L, XL",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Pink", "Lilac", "Grey", "Black", "Cream"],
    availableSizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: 8,
    name: "Women's Jogger Pants",
    category: "Women's Wear",
    description: "Trendy fleece jogger pants with comfortable fit.",
    fullDescription: "Our women's jogger pants offer a flattering fit with maximum comfort. The tapered leg design looks stylish while the soft fleece keeps you warm. Features include an elastic waistband, side pockets, and ribbed ankle cuffs.",
    minOrder: "100 pieces",
    price: 9.49,
    tags: ["Joggers", "Pants", "Fleece"],
    color: "from-rose-100 to-rose-200",
    features: [
      "Flattering tapered fit",
      "Elastic waistband",
      "Side pockets",
      "Ribbed ankle cuffs",
      "Soft fleece material",
      "Versatile styling"
    ],
    specifications: {
      "Material": "Polyester Fleece",
      "Weight": "250gsm",
      "Sizes": "XS, S, M, L, XL",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Black", "Grey", "Navy", "Pink"],
    availableSizes: ["XS", "S", "M", "L", "XL"]
  },
  
  // Kids' Wear
  {
    id: 9,
    name: "Kids' Fleece Tracksuit",
    category: "Kids' Wear",
    description: "Durable and comfortable tracksuit for active children.",
    fullDescription: "Keep your little ones warm and comfortable with our kids' fleece tracksuit. Built to withstand active play, this tracksuit is durable yet soft. The easy-care fabric makes it perfect for everyday wear, while the fun colours appeal to children of all ages.",
    minOrder: "50 sets",
    price: 12.99,
    tags: ["Tracksuit", "Fleece", "Kids"],
    color: "from-sky-100 to-sky-200",
    features: [
      "Durable for active play",
      "Soft and warm fleece",
      "Easy to put on/take off",
      "Machine washable",
      "Available in fun colours",
      "Room to grow"
    ],
    specifications: {
      "Material": "100% Polyester Fleece",
      "Weight": "240gsm",
      "Sizes": "3-4Y, 5-6Y, 7-8Y, 9-10Y, 11-12Y",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Blue", "Red", "Navy", "Green", "Black"],
    availableSizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y", "11-12Y"]
  },
  {
    id: 10,
    name: "Kids' Fleece Hoodie",
    category: "Kids' Wear",
    description: "Warm and soft fleece hoodie for kids.",
    fullDescription: "Our kids' fleece hoodie is perfect for school, play, or layering. The soft fleece material keeps children warm, while the fun designs and colours make it a favourite. Features include a front pocket and a comfortable hood.",
    minOrder: "100 pieces",
    price: 8.99,
    tags: ["Hoodie", "Fleece", "Kids"],
    color: "from-sky-100 to-sky-200",
    features: [
      "Soft, warm fleece",
      "Front kangaroo pocket",
      "Comfortable hood",
      "Easy-care fabric",
      "Available in fun colours",
      "Durable construction"
    ],
    specifications: {
      "Material": "Polyester Fleece",
      "Weight": "220gsm",
      "Sizes": "3-4Y, 5-6Y, 7-8Y, 9-10Y, 11-12Y",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Blue", "Red", "Green", "Navy", "Grey"],
    availableSizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y", "11-12Y"]
  },
  {
    id: 11,
    name: "Kids' Jogger Pants",
    category: "Kids' Wear",
    description: "Comfortable jogger pants designed for children's active lifestyle.",
    fullDescription: "Designed for comfort and movement, our kids' jogger pants are perfect for active children. The elastic waistband ensures a good fit, while the soft fleece keeps them warm during outdoor play. Durable enough to withstand playground adventures.",
    minOrder: "100 pieces",
    price: 6.99,
    tags: ["Joggers", "Pants", "Kids"],
    color: "from-sky-100 to-sky-200",
    features: [
      "Elastic waistband",
      "Soft and warm",
      "Room for movement",
      "Durable fabric",
      "Easy to wash",
      "Available in multiple colours"
    ],
    specifications: {
      "Material": "Polyester Fleece",
      "Weight": "220gsm",
      "Sizes": "3-4Y, 5-6Y, 7-8Y, 9-10Y, 11-12Y",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Navy", "Grey", "Black", "Blue"],
    availableSizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y", "11-12Y"]
  },
  {
    id: 12,
    name: "Kids' Loungewear Set",
    category: "Kids' Wear",
    description: "Cozy loungewear set for kids.",
    fullDescription: "Make bedtime cozy with our kids' loungewear set. The soft fleece material is gentle on sensitive skin, while the comfortable fit allows for a good night's sleep. Perfect for sleepovers or relaxing at home.",
    minOrder: "50 sets",
    price: 10.99,
    tags: ["Loungewear", "Fleece", "Kids"],
    color: "from-sky-100 to-sky-200",
    features: [
      "Ultra-soft fleece",
      "Comfortable for sleeping",
      "Gentle on skin",
      "Easy-care fabric",
      "Fun colours available",
      "Perfect for gifting"
    ],
    specifications: {
      "Material": "Polyester Fleece Blend",
      "Weight": "200gsm",
      "Sizes": "3-4Y, 5-6Y, 7-8Y, 9-10Y, 11-12Y",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Blue", "Pink", "Green", "Purple"],
    availableSizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y", "11-12Y"]
  },
  
  // Fabrics
  {
    id: 13,
    name: "Polyester Fleece Fabric",
    category: "Fabrics",
    description: "High-quality polyester fleece fabric by the metre.",
    fullDescription: "Our premium polyester fleece fabric is perfect for garment manufacturing, crafts, and DIY projects. This high-quality fabric offers excellent warmth, durability, and easy care. Available in a wide range of colours to suit any project.",
    minOrder: "100 metres",
    price: 4.99,
    tags: ["Polyester", "Fleece", "Bulk"],
    color: "from-indigo-100 to-indigo-200",
    features: [
      "High-quality polyester",
      "Soft brushed surface",
      "Excellent warmth retention",
      "Easy to sew and work with",
      "Colour-fast and durable",
      "Available in bulk quantities"
    ],
    specifications: {
      "Material": "100% Polyester",
      "Weight": "280gsm",
      "Width": "160cm",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Black", "Navy", "Grey", "Red", "Blue", "Green", "White"],
    availableSizes: []
  },
  {
    id: 14,
    name: "Jersey Knit Fabric",
    category: "Fabrics",
    description: "Premium jersey knit fabric perfect for garments.",
    fullDescription: "Our jersey knit fabric is a versatile choice for t-shirts, dresses, and casual wear. The natural stretch provides comfort and movement, while the soft hand feel makes it pleasant to wear. Perfect for both commercial manufacturing and home sewing projects.",
    minOrder: "100 metres",
    price: 5.49,
    tags: ["Jersey", "Knit", "Bulk"],
    color: "from-indigo-100 to-indigo-200",
    features: [
      "Natural 4-way stretch",
      "Soft hand feel",
      "Excellent drape",
      "Easy to sew",
      "Breathable and comfortable",
      "Suitable for various garments"
    ],
    specifications: {
      "Material": "95% Cotton, 5% Elastane",
      "Weight": "180gsm",
      "Width": "150cm",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Black", "White", "Navy", "Grey", "Pink", "Blue"],
    availableSizes: []
  },
  {
    id: 15,
    name: "Cotton Blend Fabric",
    category: "Fabrics",
    description: "Soft cotton blend fabric suitable for various garment types.",
    fullDescription: "Our cotton blend fabric combines the natural breathability of cotton with the durability of synthetic fibres. This versatile fabric is suitable for a wide range of garments including shirts, dresses, and children's clothing.",
    minOrder: "100 metres",
    price: 6.99,
    tags: ["Cotton", "Blend", "Bulk"],
    color: "from-indigo-100 to-indigo-200",
    features: [
      "Breathable cotton blend",
      "Soft and comfortable",
      "Easy-care properties",
      "Versatile for many uses",
      "Good colour retention",
      "Suitable for printing"
    ],
    specifications: {
      "Material": "65% Cotton, 35% Polyester",
      "Weight": "160gsm",
      "Width": "150cm",
      "Care": "Machine wash 40°C"
    },
    availableColors: ["White", "Black", "Navy", "Pink", "Blue", "Yellow"],
    availableSizes: []
  },
  {
    id: 16,
    name: "Microfiber Fabric",
    category: "Fabrics",
    description: "Lightweight microfiber fabric with smooth finish.",
    fullDescription: "Our microfiber fabric is lightweight, smooth, and quick-drying, making it ideal for activewear, sportswear, and performance garments. The moisture-wicking properties keep the wearer comfortable during physical activity.",
    minOrder: "100 metres",
    price: 5.99,
    tags: ["Microfiber", "Lightweight", "Bulk"],
    color: "from-indigo-100 to-indigo-200",
    features: [
      "Lightweight and smooth",
      "Moisture-wicking",
      "Quick-drying",
      "Excellent for activewear",
      "Soft against skin",
      "Durable and long-lasting"
    ],
    specifications: {
      "Material": "100% Polyester Microfiber",
      "Weight": "120gsm",
      "Width": "150cm",
      "Care": "Machine wash 30°C"
    },
    availableColors: ["Black", "Navy", "White", "Grey", "Red", "Blue"],
    availableSizes: []
  }
];

function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { addToCart, totalItems, setIsCartOpen } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [isAdded, setIsAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'specifications'>('description');

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-500 mb-6">The product you're looking for doesn't exist.</p>
          <Link 
            to="/products" 
            className="inline-flex items-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  // Get related products (same category, excluding current)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      minOrder: product.minOrder,
      color: product.color,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const colorMap: Record<string, string> = {
    "Black": "bg-gray-900",
    "Navy": "bg-blue-900",
    "Grey": "bg-gray-500",
    "Charcoal": "bg-gray-700",
    "Burgundy": "bg-red-900",
    "Olive": "bg-green-700",
    "Pink": "bg-pink-400",
    "Lilac": "bg-purple-400",
    "Cream": "bg-amber-100",
    "Blue": "bg-blue-500",
    "Red": "bg-red-500",
    "Green": "bg-green-500",
    "Purple": "bg-purple-500",
    "White": "bg-white border-2 border-gray-200",
    "Yellow": "bg-yellow-400"
  };

  return (
    <div className="min-h-screen bg-white">
      <CartDrawer />
      
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-700 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 40 40" className="w-10 h-10">
                  <ellipse cx="20" cy="22" rx="16" ry="10" fill="white" />
                  <ellipse cx="12" cy="18" rx="8" ry="6" fill="white" />
                  <ellipse cx="28" cy="18" rx="8" ry="6" fill="white" />
                  <text x="20" y="25" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="bold">KTUK</text>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-blue-800">KTUK</h1>
                <p className="text-xs text-gray-500">Knitwear Textile UK Ltd</p>
              </div>
            </Link>
            
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">Home</Link>
              <Link to="/products" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">Products</Link>
              <Link to="/contact" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">Contact</Link>
            </div>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-700 text-white text-xs rounded-full flex items-center justify-center font-medium">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-blue-700 transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/products" className="hover:text-blue-700 transition-colors">Products</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div>
              <div className={`aspect-square bg-gradient-to-br ${product.color} rounded-2xl flex items-center justify-center relative`}>
                <Package className="w-32 h-32 text-gray-400/50" />
                <button className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
                  <Heart className="w-5 h-5 text-gray-600" />
                </button>
                <button className="absolute top-4 right-16 p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
                  <Share2 className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              
              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Factory className="w-6 h-6 text-blue-700 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">Direct from Factory</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Shield className="w-6 h-6 text-blue-700 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">Quality Guaranteed</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Truck className="w-6 h-6 text-blue-700 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">Fast UK Delivery</p>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full">
                  {product.category}
                </span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-500">(4.9) 128 reviews</span>
              </div>

              <p className="text-3xl font-bold text-blue-700 mb-2">
                £{product.price.toFixed(2)}
              </p>
              <p className="text-sm text-gray-500 mb-6">
                Minimum Order: <span className="font-semibold text-gray-700">{product.minOrder}</span>
              </p>

              <p className="text-gray-600 mb-8 leading-relaxed">
                {product.fullDescription}
              </p>

              {/* Color Selection */}
              {product.availableColors.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Available Colours {selectedColor && `- ${selectedColor}`}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.availableColors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-10 h-10 rounded-full ${colorMap[color] || 'bg-gray-300'} ${
                          selectedColor === color ? 'ring-2 ring-offset-2 ring-blue-500' : ''
                        } transition-all`}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {product.availableSizes.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Available Sizes {selectedSize && `- ${selectedSize}`}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.availableSizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                          selectedSize === size
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 hover:border-gray-300 text-gray-700'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity and Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex items-center border-2 border-gray-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 hover:bg-gray-100 transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="px-6 py-3 font-semibold min-w-[80px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 hover:bg-gray-100 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 py-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                    isAdded
                      ? 'bg-green-500 text-white'
                      : 'bg-blue-700 text-white hover:bg-blue-800'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-5 h-5" />
                      Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5" />
                      Add to Cart - £{(product.price * quantity).toFixed(2)}
                    </>
                  )}
                </button>
              </div>

              {/* Contact for Bulk Pricing */}
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-semibold text-blue-900 mb-2">Need bulk pricing?</h3>
                <p className="text-sm text-blue-700 mb-4">
                  Contact us for special rates on large orders over £1000
                </p>
                <div className="flex gap-3">
                  <a 
                    href="tel:07747584183"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-blue-700 px-4 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Call Us
                  </a>
                  <a 
                    href="mailto:hasan.haq@knitweartextile.com"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-blue-700 px-4 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 border-b border-gray-200 mb-8">
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-4 font-semibold transition-colors ${
                activeTab === 'description'
                  ? 'text-blue-700 border-b-2 border-blue-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Features & Description
            </button>
            <button
              onClick={() => setActiveTab('specifications')}
              className={`pb-4 font-semibold transition-colors ${
                activeTab === 'specifications'
                  ? 'text-blue-700 border-b-2 border-blue-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Specifications
            </button>
          </div>

          {activeTab === 'description' ? (
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Product Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full">
                <tbody>
                  {Object.entries(product.specifications).map(([key, value], index) => (
                    <tr key={key} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="px-6 py-4 font-medium text-gray-700 w-1/3">{key}</td>
                      <td className="px-6 py-4 text-gray-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedProducts.map((related) => (
                <Link
                  key={related.id}
                  to={`/product/${related.id}`}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all"
                >
                  <div className={`aspect-[4/3] bg-gradient-to-br ${related.color} flex items-center justify-center`}>
                    <Package className="w-16 h-16 text-gray-400/50" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors mb-2">
                      {related.name}
                    </h3>
                    <p className="text-2xl font-bold text-blue-700">£{related.price.toFixed(2)}</p>
                    <p className="text-xs text-gray-500 mt-1">Min: {related.minOrder}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Add this product to your cart and continue shopping, or contact us for bulk pricing on large orders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleAddToCart}
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white border-2 border-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-500 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">KTUK</span>
                </div>
                <div>
                  <p className="font-bold">KTUK</p>
                  <p className="text-xs text-gray-400">Knitwear Textile UK Ltd</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Manchester-based garment wholesaler with direct manufacturing in Pakistan.
              </p>
            </div>

            <div>
              <p className="font-semibold mb-4">Quick Links</p>
              <div className="space-y-2">
                <Link to="/" className="block text-gray-400 hover:text-white text-sm transition-colors">Home</Link>
                <Link to="/products" className="block text-gray-400 hover:text-white text-sm transition-colors">Products</Link>
                <Link to="/contact" className="block text-gray-400 hover:text-white text-sm transition-colors">Contact</Link>
              </div>
            </div>

            <div>
              <p className="font-semibold mb-4">Contact</p>
              <div className="space-y-2 text-sm text-gray-400">
                <p>07747 584183</p>
                <p>hasan.haq@knitweartextile.com</p>
                <p>Manchester, UK</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} KTUK (Knitwear Textile UK Ltd). All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ProductDetail;
