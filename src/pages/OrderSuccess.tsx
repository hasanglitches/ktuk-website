import { CheckCircle, Package, Home, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

function OrderSuccess() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
        <p className="text-gray-600 mb-6">
          Thank you for your order. We've sent a confirmation email with your order details. 
          Our team will contact you shortly to confirm your order and arrange delivery.
        </p>

        <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-700" />
            What happens next?
          </h3>
          <ol className="space-y-2 text-sm text-gray-600 list-decimal list-inside">
            <li>We'll review your order within 24 hours</li>
            <li>Our team will contact you to confirm availability</li>
            <li>Payment confirmation and invoice will be sent</li>
            <li>Your order will be dispatched from our Manchester warehouse</li>
          </ol>
        </div>

        <div className="space-y-3">
          <Link 
            to="/" 
            className="w-full inline-flex items-center justify-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
          >
            <Home className="w-5 h-5" />
            Return to Home
          </Link>
          
          <div className="pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-500 mb-3">Questions about your order?</p>
            <div className="flex justify-center gap-4">
              <a 
                href="tel:07747584183" 
                className="inline-flex items-center gap-2 text-blue-700 hover:underline"
              >
                <Phone className="w-4 h-4" />
                Call Us
              </a>
              <a 
                href="mailto:hasan.haq@knitweartextile.com" 
                className="inline-flex items-center gap-2 text-blue-700 hover:underline"
              >
                <Mail className="w-4 h-4" />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
