
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">AquaPure</h3>
            <p className="text-gray-600 mb-4">
              Providing high-quality water filtration solutions for healthier homes since 2010.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="text-gray-600 hover:text-aqua-600 transition-colors">
                  Shop All Filters
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-aqua-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-600 hover:text-aqua-600 transition-colors">
                  Water Quality Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-aqua-600 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-lg mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/shipping" className="text-gray-600 hover:text-aqua-600 transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-600 hover:text-aqua-600 transition-colors">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-600 hover:text-aqua-600 transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-600 hover:text-aqua-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <p className="text-gray-600 mb-2">support@aquapure.com</p>
            <p className="text-gray-600 mb-4">1-800-AQUAPURE</p>
            <p className="text-gray-600">
              123 Filter Street<br />
              Clearwater, CA 90210
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} AquaPure Water Filters. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-600 hover:text-aqua-600 transition-colors">
              Facebook
            </a>
            <a href="#" className="text-gray-600 hover:text-aqua-600 transition-colors">
              Instagram
            </a>
            <a href="#" className="text-gray-600 hover:text-aqua-600 transition-colors">
              Twitter
            </a>
            <a href="#" className="text-gray-600 hover:text-aqua-600 transition-colors">
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
