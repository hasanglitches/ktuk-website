import { Phone, Mail, MapPin, Factory, Users, Package, TrendingDown, ArrowRight, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { CartDrawer } from '../components/CartDrawer';

function Home() {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <div className="min-h-screen bg-white">
      <CartDrawer />
      
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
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
            </div>
            
            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-gray-600 hover:text-blue-700 font-medium transition-colors">About</a>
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

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-700/50 px-4 py-2 rounded-full mb-6">
              <Factory className="w-4 h-4" />
              <span className="text-sm font-medium">Direct from Our Factory in Pakistan</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Premium Wholesale Garments For All
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Manchester-based wholesaler specialising in fleece garments, polyester fabrics, and jersey wear. 
              Supplying retailers with quality products at competitive prices.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-2 bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Get in Touch
              </Link>
              <Link 
                to="/products" 
                className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                <Package className="w-5 h-5" />
                View All Products
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Factory className="w-8 h-8 text-blue-700" />
              </div>
              <p className="text-3xl font-bold text-gray-900">Own Factory</p>
              <p className="text-gray-500 text-sm mt-1">Direct Manufacturing</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Users className="w-8 h-8 text-blue-700" />
              </div>
              <p className="text-3xl font-bold text-gray-900">400+</p>
              <p className="text-gray-500 text-sm mt-1">Skilled Workers</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <MapPin className="w-8 h-8 text-blue-700" />
              </div>
              <p className="text-3xl font-bold text-gray-900">2</p>
              <p className="text-gray-500 text-sm mt-1">Manchester Warehouses</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <TrendingDown className="w-8 h-8 text-blue-700" />
              </div>
              <p className="text-3xl font-bold text-gray-900">Best Prices</p>
              <p className="text-gray-500 text-sm mt-1">Factory Direct</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-blue-700 font-semibold mb-4">
                <div className="w-8 h-0.5 bg-blue-700"></div>
                About Us
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Established Supply Chain, Trusted Quality
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                KTUK (Knitwear Textile UK Ltd) is a Manchester-based garment wholesaler with a direct 
                link to our manufacturing facility in Pakistan. With over 400 skilled workers, we 
                produce high-quality fleece garments, polyester fabrics, and jersey wear.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We operate strictly as wholesalers, supplying businesses with premium products at 
                competitive prices. Our established supply chain ensures consistent quality and 
                reliable delivery to our UK-based warehouses.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="font-semibold text-blue-900">Wholesale Only</p>
                  <p className="text-sm text-blue-700">B2B Supply</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="font-semibold text-blue-900">Direct Import</p>
                  <p className="text-sm text-blue-700">Factory to You</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <Factory className="w-24 h-24 text-blue-700 mx-auto mb-4" />
                  <p className="text-blue-800 font-semibold">Our Manufacturing Facility</p>
                  <p className="text-blue-600 text-sm">Pakistan</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100">
                <p className="text-2xl font-bold text-blue-700">400+</p>
                <p className="text-sm text-gray-500">Workers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-blue-700 font-semibold mb-4">
              <div className="w-8 h-0.5 bg-blue-700"></div>
              Our Products
              <div className="w-8 h-0.5 bg-blue-700"></div>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Specialised in Fleece & Fabric
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a comprehensive range of garments and fabrics, all manufactured to the highest 
              standards in our own facility.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Men's Wear */}
            <Link to="/product/1" className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all">
              <div className="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center relative">
                <Package className="w-16 h-16 text-slate-400" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 text-gray-900 px-4 py-2 rounded-lg font-medium text-sm">
                    View Details
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">Men's Wear</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Fleece tracksuits, loungewear, and casual garments designed for comfort and style.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">Tracksuits</span>
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">Loungewear</span>
                </div>
              </div>
            </Link>

            {/* Women's Wear */}
            <Link to="/product/5" className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all">
              <div className="aspect-[4/3] bg-gradient-to-br from-rose-100 to-rose-200 flex items-center justify-center relative">
                <Package className="w-16 h-16 text-rose-400" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 text-gray-900 px-4 py-2 rounded-lg font-medium text-sm">
                    View Details
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">Women's Wear</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Comfortable fleece loungewear and casual garments for everyday wear.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">Loungewear</span>
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">Casual</span>
                </div>
              </div>
            </Link>

            {/* Kids' Wear */}
            <Link to="/product/9" className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all">
              <div className="aspect-[4/3] bg-gradient-to-br from-sky-100 to-sky-200 flex items-center justify-center relative">
                <Package className="w-16 h-16 text-sky-400" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 text-gray-900 px-4 py-2 rounded-lg font-medium text-sm">
                    View Details
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">Kids' Wear</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Durable and comfortable fleece garments designed for active children.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">Tracksuits</span>
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">Casual</span>
                </div>
              </div>
            </Link>

            {/* Fabrics */}
            <Link to="/product/13" className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all">
              <div className="aspect-[4/3] bg-gradient-to-br from-indigo-100 to-indigo-200 flex items-center justify-center relative">
                <Package className="w-16 h-16 text-indigo-400" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 text-gray-900 px-4 py-2 rounded-lg font-medium text-sm">
                    View Details
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">Fabrics</h4>
                <p className="text-gray-600 text-sm mb-4">
                  High-quality polyester and jersey fabrics available in bulk quantities.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">Polyester</span>
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">Jersey</span>
                </div>
              </div>
            </Link>
          </div>

          {/* View All Products Button */}
          <div className="text-center mt-12">
            <Link 
              to="/products" 
              className="inline-flex items-center gap-2 bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors shadow-lg hover:shadow-xl"
            >
              <Package className="w-5 h-5" />
              Shop All Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="inline-flex items-center gap-2 text-blue-700 font-semibold mb-4">
                <div className="w-8 h-0.5 bg-blue-700"></div>
                Contact Us
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Get in Touch
              </h3>
              <p className="text-gray-600 leading-relaxed mb-8">
                Ready to place a wholesale order or have questions about our products? 
                Contact us today. We're here to help businesses grow with quality garments 
                at competitive prices.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-blue-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-600">07747 584183</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-blue-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">hasan.haq@knitweartextile.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Warehouse Locations</p>
                    <p className="text-gray-600">149 Great Ducie Street, Manchester M3 1FB</p>
                    <p className="text-gray-600">17 Collingham Street, Manchester M8 8RQ</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Business Hours</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monday - Friday</span>
                  <span className="font-medium text-gray-900">9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Saturday</span>
                  <span className="font-medium text-gray-900">By Appointment</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunday</span>
                  <span className="font-medium text-gray-900">Closed</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800 font-medium mb-2">Wholesale Only</p>
                <p className="text-sm text-blue-600">
                  We supply exclusively to businesses. Minimum order quantities apply. 
                  Contact us for pricing and availability.
                </p>
              </div>
            </div>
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
                <a href="#about" className="block text-gray-400 hover:text-white text-sm transition-colors">About Us</a>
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

export default Home;
