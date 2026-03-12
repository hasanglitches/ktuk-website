import { ArrowLeft, Package, Phone, ShoppingCart, Filter, Search, Check, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { CartDrawer } from '../components/CartDrawer';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  minOrder: string;
  price: number;
  tags: string[];
  color: string;
}

const products: Product[] = [
  // Men's Wear
  {
    id: 1,
    name: "Men's Fleece Tracksuit",
    category: "Men's Wear",
    description: "High-quality fleece tracksuit set including jacket and pants. Comfortable fit for everyday wear and sports activities.",
    minOrder: "50 sets",
    price: 18.99,
    tags: ["Tracksuit", "Fleece", "Sportswear"],
    color: "from-slate-100 to-slate-200"
  },
  {
    id: 2,
    name: "Men's Loungewear Set",
    category: "Men's Wear",
    description: "Premium fleece loungewear for ultimate comfort at home. Soft, warm, and durable fabric.",
    minOrder: "50 sets",
    price: 15.99,
    tags: ["Loungewear", "Fleece", "Casual"],
    color: "from-slate-100 to-slate-200"
  },
  {
    id: 3,
    name: "Men's Zip-Up Hoodie",
    category: "Men's Wear",
    description: "Classic zip-up fleece hoodie available in multiple colours. Perfect for layering.",
    minOrder: "100 pieces",
    price: 12.99,
    tags: ["Hoodie", "Fleece", "Casual"],
    color: "from-slate-100 to-slate-200"
  },
  {
    id: 4,
    name: "Men's Jogger Pants",
    category: "Men's Wear",
    description: "Comfortable fleece jogger pants with elastic waistband and ankle cuffs.",
    minOrder: "100 pieces",
    price: 9.99,
    tags: ["Joggers", "Pants", "Fleece"],
    color: "from-slate-100 to-slate-200"
  },
  
  // Women's Wear
  {
    id: 5,
    name: "Women's Fleece Tracksuit",
    category: "Women's Wear",
    description: "Stylish and comfortable fleece tracksuit designed for women. Modern fit and soft fabric.",
    minOrder: "50 sets",
    price: 17.99,
    tags: ["Tracksuit", "Fleece", "Sportswear"],
    color: "from-rose-100 to-rose-200"
  },
  {
    id: 6,
    name: "Women's Loungewear Set",
    category: "Women's Wear",
    description: "Elegant and cozy loungewear set perfect for relaxing at home. Premium fleece material.",
    minOrder: "50 sets",
    price: 14.99,
    tags: ["Loungewear", "Fleece", "Casual"],
    color: "from-rose-100 to-rose-200"
  },
  {
    id: 7,
    name: "Women's Pullover Hoodie",
    category: "Women's Wear",
    description: "Soft pullover fleece hoodie with kangaroo pocket. Available in various colours.",
    minOrder: "100 pieces",
    price: 11.99,
    tags: ["Hoodie", "Fleece", "Casual"],
    color: "from-rose-100 to-rose-200"
  },
  {
    id: 8,
    name: "Women's Jogger Pants",
    category: "Women's Wear",
    description: "Trendy fleece jogger pants with comfortable fit and stylish design.",
    minOrder: "100 pieces",
    price: 9.49,
    tags: ["Joggers", "Pants", "Fleece"],
    color: "from-rose-100 to-rose-200"
  },
  
  // Kids' Wear
  {
    id: 9,
    name: "Kids' Fleece Tracksuit",
    category: "Kids' Wear",
    description: "Durable and comfortable tracksuit for active children. Available in various sizes.",
    minOrder: "50 sets",
    price: 12.99,
    tags: ["Tracksuit", "Fleece", "Kids"],
    color: "from-sky-100 to-sky-200"
  },
  {
    id: 10,
    name: "Kids' Fleece Hoodie",
    category: "Kids' Wear",
    description: "Warm and soft fleece hoodie for kids. Perfect for school and play.",
    minOrder: "100 pieces",
    price: 8.99,
    tags: ["Hoodie", "Fleece", "Kids"],
    color: "from-sky-100 to-sky-200"
  },
  {
    id: 11,
    name: "Kids' Jogger Pants",
    category: "Kids' Wear",
    description: "Comfortable jogger pants designed for children's active lifestyle.",
    minOrder: "100 pieces",
    price: 6.99,
    tags: ["Joggers", "Pants", "Kids"],
    color: "from-sky-100 to-sky-200"
  },
  {
    id: 12,
    name: "Kids' Loungewear Set",
    category: "Kids' Wear",
    description: "Cozy loungewear set for kids. Soft fleece perfect for bedtime and relaxing.",
    minOrder: "50 sets",
    price: 10.99,
    tags: ["Loungewear", "Fleece", "Kids"],
    color: "from-sky-100 to-sky-200"
  },
  
  // Fabrics
  {
    id: 13,
    name: "Polyester Fleece Fabric",
    category: "Fabrics",
    description: "High-quality polyester fleece fabric by the metre. Soft, warm, and durable. Available in multiple colours.",
    minOrder: "100 metres",
    price: 4.99,
    tags: ["Polyester", "Fleece", "Bulk"],
    color: "from-indigo-100 to-indigo-200"
  },
  {
    id: 14,
    name: "Jersey Knit Fabric",
    category: "Fabrics",
    description: "Premium jersey knit fabric perfect for garments. Stretchy and comfortable.",
    minOrder: "100 metres",
    price: 5.49,
    tags: ["Jersey", "Knit", "Bulk"],
    color: "from-indigo-100 to-indigo-200"
  },
  {
    id: 15,
    name: "Cotton Blend Fabric",
    category: "Fabrics",
    description: "Soft cotton blend fabric suitable for various garment types. Breathable material.",
    minOrder: "100 metres",
    price: 6.99,
    tags: ["Cotton", "Blend", "Bulk"],
    color: "from-indigo-100 to-indigo-200"
  },
  {
    id: 16,
    name: "Microfiber Fabric",
    category: "Fabrics",
    description: "Lightweight microfiber fabric with smooth finish. Great for activewear.",
    minOrder: "100 metres",
    price: 5.99,
    tags: ["Microfiber", "Lightweight", "Bulk"],
    color: "from-indigo-100 to-indigo-200"
  }
];

const categories = ["All", "Men's Wear", "Women's Wear", "Kids' Wear", "Fabrics"];

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [addedProducts, setAddedProducts] = useState<number[]>([]);
  const { addToCart, totalItems, setIsCartOpen } = useCart();

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      minOrder: product.minOrder,
      color: product.color,
    });
    
    // Show added feedback
    setAddedProducts(prev => [...prev, product.id]);
    setTimeout(() => {
      setAddedProducts(prev => prev.filter(id => id !== product.id));
    }, 1500);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Men's Wear": return "bg-slate-50 text-slate-700 border-slate-200";
      case "Women's Wear": return "bg-rose-50 text-rose-700 border-rose-200";
      case "Kids' Wear": return "bg-sky-50 text-sky-700 border-sky-200";
      case "Fabrics": return "bg-indigo-50 text-indigo-700 border-indigo-200";
      default: return "bg-blue-50 text-blue-700 border-blue-200";
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <CartDrawer />
      
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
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
            
            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">Home</Link>
              <Link to="/products" className="text-blue-700 font-medium transition-colors">Products</Link>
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

      {/* Header Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-700/50 px-4 py-2 rounded-full mb-4">
                <Package className="w-4 h-4" />
                <span className="text-sm font-medium">Wholesale Catalogue</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">Our Products</h1>
              <p className="text-blue-100 mt-2 max-w-xl">
                Browse our complete range of wholesale garments and fabrics. 
                All products manufactured in our own facility.
              </p>
            </div>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/20 transition-colors self-start"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Filters & Search Section */}
      <section className="py-6 bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 items-center">
              <Filter className="w-4 h-4 text-gray-500 mr-2" />
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-blue-700 text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-500">Try adjusting your filters or search query</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group flex flex-col"
                >
                  {/* Product Image Placeholder - Clickable */}
                  <Link 
                    to={`/product/${product.id}`}
                    className={`aspect-[4/3] bg-gradient-to-br ${product.color} flex items-center justify-center relative overflow-hidden`}
                  >
                    <Package className="w-16 h-16 text-gray-400/50" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                    <span className={`absolute top-3 left-3 px-2 py-1 rounded text-xs font-medium border ${getCategoryColor(product.category)}`}>
                      {product.category}
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="bg-white/90 text-gray-900 px-4 py-2 rounded-lg font-medium text-sm">
                        View Details
                      </span>
                    </div>
                  </Link>

                  {/* Product Info */}
                  <div className="p-5 flex-1 flex flex-col">
                    <Link to={`/product/${product.id}`}>
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
                      {product.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {product.tags.map((tag, index) => (
                        <span 
                          key={index} 
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Price & Min Order */}
                    <div className="mb-4">
                      <p className="text-2xl font-bold text-blue-700">£{product.price.toFixed(2)}</p>
                      <p className="text-xs text-gray-500">Min: {product.minOrder}</p>
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={addedProducts.includes(product.id)}
                      className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                        addedProducts.includes(product.id)
                          ? "bg-green-500 text-white"
                          : "bg-blue-700 text-white hover:bg-blue-800"
                      }`}
                    >
                      {addedProducts.includes(product.id) ? (
                        <>
                          <Check className="w-4 h-4" />
                          Added!
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Results Count */}
          <div className="mt-8 text-center text-gray-500 text-sm">
            Showing {filteredProducts.length} of {products.length} products
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Ready to Place an Order?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Add products to your cart and proceed to checkout. Contact us for wholesale pricing 
            and bulk discounts on large orders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center justify-center gap-2 bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              View Cart ({totalItems} items)
            </button>
            <a 
              href="tel:07747584183" 
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 border-2 border-blue-700 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call for Bulk Pricing
            </a>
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
            <p className="text-gray-600 text-xs mt-2">
              Wholesale Only | Registered in England
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Products;
