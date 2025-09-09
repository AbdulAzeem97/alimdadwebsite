import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  MessageCircle,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    "Hajj Packages",
    "Umrah Packages",
    "Flight Booking",
    "Student Visa",
    "Malaysia Tours",
    "Singapore Tours",
    "Thailand Tours",
    "Hotel Booking",
  ];

  const quickLinks = [
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/" },
    { label: "Testimonials", href: "/clients" },
    { label: "Gallery", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Terms & Conditions", href: "/" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-yellow-600 to-amber-600 py-8 sm:py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
            Stay Updated with AL IMDAD TRAVELS
          </h3>
          <p className="text-base sm:text-lg text-yellow-100 mb-6 sm:mb-8">
            Subscribe to our newsletter for the latest Hajj & Umrah packages, travel deals, and spiritual journey updates.
          </p>

          <form
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input
              placeholder="Enter your email address"
              className="bg-white text-gray-900 border-0 flex-1 rounded-xl"
            />
            <Button variant="golden" className="whitespace-nowrap rounded-xl">
              Subscribe Now
            </Button>
          </form>

          <p className="text-xs sm:text-sm text-yellow-200 mt-4">
            Join 10,000+ subscribers. No spam, unsubscribe anytime.
          </p>
        </div>
      </div>

      {/* Department Contacts Section */}
      <div className="py-12 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-3">Contact Our Departments</h3>
            <p className="text-gray-300 text-lg">Get in touch with the right department for your needs</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Study Abroad & Immigration */}
            <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-6 text-center hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-600">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h4 className="text-yellow-400 font-bold text-xl mb-4">Study Abroad & Immigration</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-center space-x-2">
                  <Phone className="w-4 h-4 text-yellow-500" />
                  <p className="text-gray-300">0333 0221140</p>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Phone className="w-4 h-4 text-yellow-500" />
                  <p className="text-gray-300">0330 0499582</p>
                </div>
                <div className="flex justify-center gap-2 mt-4">
                  <a href="https://wa.me/923330221140" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp 1</span>
                  </a>
                  <a href="https://wa.me/923300499582" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp 2</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Domestic & International Tickets */}
            <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-6 text-center hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-600">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✈</span>
              </div>
              <h4 className="text-blue-400 font-bold text-xl mb-4">Domestic & International Tickets</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-center space-x-2">
                  <Phone className="w-4 h-4 text-blue-500" />
                  <p className="text-gray-300">0333 0221141</p>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Phone className="w-4 h-4 text-blue-500" />
                  <p className="text-gray-300">0333 0221142</p>
                </div>
                <div className="flex justify-center gap-2 mt-4">
                  <a href="https://wa.me/923330221141" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp 1</span>
                  </a>
                  <a href="https://wa.me/923330221142" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp 2</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Hajj & Umrah */}
            <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-6 text-center hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-600">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🕋</span>
              </div>
              <h4 className="text-green-400 font-bold text-xl mb-4">Hajj & Umrah</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-center space-x-2">
                  <Phone className="w-4 h-4 text-green-500" />
                  <p className="text-gray-300">0333 0221143</p>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Phone className="w-4 h-4 text-green-500" />
                  <p className="text-gray-300">0330 0499579</p>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Phone className="w-4 h-4 text-green-500" />
                  <p className="text-gray-300">0330 0499581</p>
                </div>
                <div className="flex justify-center gap-1 mt-4">
                  <a href="https://wa.me/923330221143" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center space-x-1">
                    <MessageCircle className="w-3 h-3" />
                    <span>WA 1</span>
                  </a>
                  <a href="https://wa.me/923300499579" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center space-x-1">
                    <MessageCircle className="w-3 h-3" />
                    <span>WA 2</span>
                  </a>
                  <a href="https://wa.me/923300499581" target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center space-x-1">
                    <MessageCircle className="w-3 h-3" />
                    <span>WA 3</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="py-8 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">Visit Our Office</h3>
            <p className="text-gray-300">Find us at our convenient location in Karachi</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative w-full h-64 md:h-80 rounded-lg overflow-hidden shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.1234567890123!2d67.0950648!3d24.9197337!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb338ccc58cfddb%3A0x70190a2c3a7d667f!2sAL%20IMDAD%20TRAVELS%20PVT%20LTD%20(BUKHARI%20TRAVELS)!5e0!3m2!1sen!2spk!4v1234567890123!5m2!1sen!2spk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="AL IMDAD Travels Office Location"
                className="rounded-lg"
              ></iframe>
            </div>
            <div className="mt-4 text-center">
              <p className="text-gray-300 text-sm">
                <MapPin className="w-4 h-4 inline mr-2 text-yellow-500" />
                Office No # G-1, FL-4/10, Main Rashid Minhas Road, Gulshan-e-Iqbal Block 5, NIPA Chowrangi, Karachi
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-10 sm:py-16 px-4">
        <div className="container mx-auto">
          <div className="grid gap-10 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Company Info */}
            <div className="space-y-6 text-center sm:text-left">
              <div>
                <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-xl">AL</span>
                  </div>
                  <div className="mt-2 sm:mt-0">
                    <h3 className="text-lg sm:text-xl font-bold text-white">AL IMDAD TRAVELS</h3>
                    <p className="text-sm text-yellow-400">AL IMDAD GROUP OF TRAVEL AGENCIES</p>
                  </div>
                </div>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                  Your trusted partner for spiritual journeys and travel experiences. Serving pilgrims and travelers for over 15 years with excellence and dedication.
                </p>
              </div>

              {/* Social Links */}
             {/* Social Links */}
<div>
  <h4 className="font-semibold mb-3">Follow Us</h4>
  <div className="flex justify-center sm:justify-start space-x-3 sm:space-x-4">
    <a
      href="https://www.facebook.com/AlImdadTravels/"
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 hover:bg-yellow-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
    >
      <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
    </a>
    <a
      href="https://www.instagram.com/alimdadtravels/?next=%2F"
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 hover:bg-yellow-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
    >
      <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
    </a>
    <a
      href="https://www.youtube.com/@ALIMDADTRAVELSPVTLTD"
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 hover:bg-yellow-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
    >
      <Youtube className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
    </a>
    <a
      href="https://www.tiktok.com/@alimdadtravelspvtltd"
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-800 hover:bg-yellow-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
    >
      <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
    </a>
  </div>
</div>

            </div>

            {/* Services */}
            <div className="text-center sm:text-left">
              <h4 className="text-base sm:text-lg font-semibold mb-5">Our Services</h4>
              <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
                {services.map((service, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors flex items-center justify-center sm:justify-start group">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div className="text-center sm:text-left">
              <h4 className="text-base sm:text-lg font-semibold mb-5">Quick Links</h4>
              <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link to={link.href} className="text-gray-300 hover:text-yellow-400 transition-colors flex items-center justify-center sm:justify-start group">
                      <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="text-center sm:text-left">
              <h4 className="text-base sm:text-lg font-semibold mb-5">Contact Information</h4>
              <div className="space-y-3 text-sm sm:text-base">
                <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-3">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 flex-shrink-0 mx-auto sm:mx-0 mb-1 sm:mb-0" />
                  <p className="text-gray-300">
                    AL IMDAD Travels (Private) Limited<br />
                    Office No # G-1, FL-4/10, Main Rashid Minhas Road, Gulshan-e-Iqbal Block 5, NIPA Chowrangi, Karachi.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-3">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 mx-auto sm:mx-0 mb-1 sm:mb-0" />
                  <p className="text-gray-300">info@alimdadtravels.com</p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-3">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 mx-auto sm:mx-0 mb-1 sm:mb-0" />
                  <p className="text-gray-300">Mon - Sat: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-4 sm:py-6 text-center sm:text-left px-4">
        <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
          <div>
            <p className="text-gray-400 text-xs sm:text-sm">
              © {currentYear} AL IMDAD TRAVELS (AL IMDAD GROUP). All rights reserved.
            </p>
            <p className="text-gray-500 text-xs sm:text-sm">
              Serving 10k+ customers yearly • 25+ airlines • 150,000+ hotels worldwide
            </p>
          </div>
          <div className="flex space-x-4">
            <Link to="/privacy-policy" className="text-gray-400 hover:text-yellow-400 text-xs sm:text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/" className="text-gray-400 hover:text-yellow-400 text-xs sm:text-sm transition-colors">
              Terms of Service
            </Link>
            <Link to="/" className="text-gray-400 hover:text-yellow-400 text-xs sm:text-sm transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
