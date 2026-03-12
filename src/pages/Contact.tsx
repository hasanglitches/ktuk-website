import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  MessageSquare,
  Factory,
  Users,
  Package,
  ArrowRight,
  ShoppingCart
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { CartDrawer } from '../components/CartDrawer';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}

function Contact() {
  const { totalItems, setIsCartOpen } = useCart();
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: ''
      });
    }, 3000);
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
              <Link to="/contact" className="text-blue-700 font-medium transition-colors">Contact</Link>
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
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-700/50 px-4 py-2 rounded-full mb-6">
              <MessageSquare className="w-4 h-4" />
              <span className="text-sm font-medium">Get in Touch</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Contact Us
            </h1>
            <p className="text-xl text-blue-100">
              Have questions about our products or want to place a wholesale order? 
              We're here to help your business grow.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-gray-50 -mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Phone */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Phone</h3>
              <p className="text-gray-600 mb-3">Call us for immediate assistance</p>
              <a 
                href="tel:07747584183" 
                className="text-xl font-semibold text-blue-700 hover:underline"
              >
                07747 584183
              </a>
            </div>

            {/* Email */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-600 mb-3">Send us a message anytime</p>
              <a 
                href="mailto:hasan.haq@knitweartextile.com" 
                className="text-lg font-semibold text-blue-700 hover:underline"
              >
                hasan.haq@knitweartextile.com
              </a>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Business Hours</h3>
              <p className="text-gray-600 mb-3">When we're available</p>
              <div className="text-sm">
                <p className="font-medium text-gray-900">Mon - Fri: 9:00 AM - 5:00 PM</p>
                <p className="text-gray-500">Sat: By Appointment | Sun: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Send us a Message</h2>
                <p className="text-gray-600">
                  Fill out the form below and we'll get back to you within 24 hours. 
                  For urgent inquiries, please call us directly.
                </p>
              </div>

              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-600">
                    Thank you for contacting us. We'll respond to your inquiry shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        placeholder="Smith"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        placeholder="john@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        placeholder="07700 123456"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      placeholder="Your Business Ltd"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    >
                      <option value="">Select a subject</option>
                      <option value="product-inquiry">Product Inquiry</option>
                      <option value="bulk-order">Bulk Order Request</option>
                      <option value="pricing">Pricing Information</option>
                      <option value="delivery">Delivery Questions</option>
                      <option value="returns">Returns & Exchanges</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                      placeholder="Tell us about your requirements, questions, or order details..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-700 text-white py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              )}
            </div>

            {/* Location & Info */}
            <div className="space-y-8">
              {/* Warehouse Locations */}
              <div className="bg-gray-50 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-blue-700" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Our Warehouses</h3>
                </div>

                <div className="space-y-6">
                  <div className="bg-white rounded-xl p-5 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">Warehouse 1</h4>
                    <p className="text-gray-600">
                      149 Great Ducie Street<br />
                      Manchester M3 1FB<br />
                      United Kingdom
                    </p>
                    <a 
                      href="https://maps.google.com/?q=149+Great+Ducie+Street+Manchester+M3+1FB"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-700 text-sm font-medium mt-3 hover:underline"
                    >
                      View on Map
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="bg-white rounded-xl p-5 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">Warehouse 2</h4>
                    <p className="text-gray-600">
                      17 Collingham Street<br />
                      Manchester M8 8RQ<br />
                      United Kingdom
                    </p>
                    <a 
                      href="https://maps.google.com/?q=17+Collingham+Street+Manchester+M8+8RQ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-700 text-sm font-medium mt-3 hover:underline"
                    >
                      View on Map
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="bg-blue-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Why Choose KTUK?</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Factory className="w-5 h-5 text-blue-700" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Direct from Factory</h4>
                      <p className="text-sm text-gray-600">Own manufacturing facility in Pakistan</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-blue-700" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">400+ Skilled Workers</h4>
                      <p className="text-sm text-gray-600">Experienced workforce ensuring quality</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Package className="w-5 h-5 text-blue-700" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">2 Manchester Warehouses</h4>
                      <p className="text-sm text-gray-600">Fast UK delivery and stock holding</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick CTA */}
              <div className="bg-gray-900 text-white rounded-2xl p-8 text-center">
                <h3 className="text-xl font-bold mb-3">Ready to Order?</h3>
                <p className="text-gray-300 mb-6">
                  Browse our product catalogue and add items to your cart for wholesale pricing.
                </p>
                <Link 
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-500 transition-colors w-full"
                >
                  <Package className="w-5 h-5" />
                  View Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">
              Quick answers to common questions. Can't find what you're looking for? Contact us directly.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-2">What is your minimum order quantity?</h3>
              <p className="text-gray-600 text-sm">
                Our minimum order quantities vary by product, typically ranging from 50 to 100 pieces per style. 
                Check individual product pages for specific MOQs.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-2">Do you offer samples?</h3>
              <p className="text-gray-600 text-sm">
                Yes, we can provide samples for quality checking. Sample costs are deducted from your 
                first bulk order. Contact us to arrange samples.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-2">How long does delivery take?</h3>
              <p className="text-gray-600 text-sm">
                UK delivery typically takes 3-5 business days for in-stock items. 
                For large custom orders, delivery times may vary.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-2">Do you ship internationally?</h3>
              <p className="text-gray-600 text-sm">
                We primarily serve the UK market but can arrange international shipping 
                on request. Please contact us for international orders.
              </p>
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

export default Contact;
