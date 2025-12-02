import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import { Shield, Lock, Eye, FileText, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PrivacyPolicy = () => {
  const handleContactClick = () => {
    window.location.href = '/contact';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-20 bg-gradient-to-br from-yellow-500 to-amber-600">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6">
              <Shield className="w-6 h-6 mr-2 text-white" />
              <span className="text-white font-semibold">Privacy Policy</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Your <span className="text-yellow-200">Privacy</span> Matters
            </h1>
            <p className="text-xl text-yellow-100 max-w-3xl mx-auto">
              We are committed to protecting your personal information and ensuring transparency in how we handle your data.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-yellow-200">
              {/* Header */}
              <div className="text-center mb-12">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Privacy Policy
                </h2>
                <p className="text-lg text-gray-600">
                  Al-Imdad Travels (PVT) Ltd.
                </p>
              </div>

              {/* Introduction */}
              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed mb-6">
                  At Al-Imdad Travels (PVT) Ltd., established in 2006, we are committed to protecting the privacy and confidentiality of our valued clients. This Privacy Policy explains how we collect, use, store, and safeguard your personal information when you engage with our services including Hajj & Umrah, Student Visas, Visit & Tour Visas, and Domestic & International Ticketing.
                </p>
              </div>

              {/* Policy Sections */}
              <div className="space-y-8">
                {/* Scope & Controller */}
                <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Lock className="w-5 h-5 mr-2 text-yellow-600" />
                    1. Scope & Controller
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    This Privacy Policy applies to all clients who use our services, including Hajj & Umrah, Student Visas, Visit & Tour Visas, and Domestic & International Ticketing. Al-Imdad Travels (PVT) Ltd., established in 2006, is responsible for protecting and managing your personal information.
                  </p>
                </div>

                {/* Information We Collect */}
                <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Eye className="w-5 h-5 mr-2 text-yellow-600" />
                    2. Information We Collect
                  </h3>
                  <ul className="text-gray-700 leading-relaxed space-y-2">
                    <li>• Full Name</li>
                    <li>• CNIC / Passport Number & Copy</li>
                    <li>• Contact Details (Phone, Email, Address)</li>
                    <li>• Emergency Contact Details</li>
                    <li>• Travel Itinerary & Booking Information</li>
                    <li>• Visa Application Documents (educational, financial, employment)</li>
                    <li>• Payment Information (bank details, receipts)</li>
                  </ul>
                </div>

                {/* How We Use Your Information */}
                <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-yellow-600" />
                    3. How We Use Your Information
                  </h3>
                  <ul className="text-gray-700 leading-relaxed space-y-2">
                    <li>• Processing Hajj & Umrah bookings and arrangements</li>
                    <li>• Assisting with student, visit, and tour visa applications</li>
                    <li>• Issuing domestic and international flight tickets</li>
                    <li>• Managing travel itineraries and accommodation arrangements</li>
                    <li>• Complying with government, embassy, and airline regulations</li>
                    <li>• Providing customer support and after-sales service</li>
                    <li>• Sending important updates regarding bookings and travel alerts</li>
                  </ul>
                </div>

                {/* Data Sharing & Disclosure */}
                <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Lock className="w-5 h-5 mr-2 text-yellow-600" />
                    4. Data Sharing & Disclosure
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    We do not sell or trade your personal information. However, we may share your information with trusted third parties when necessary, such as:
                  </p>
                  <ul className="text-gray-700 leading-relaxed space-y-2">
                    <li>• Airlines, Hotels, and Travel Partners</li>
                    <li>• Visa Application Centers & Embassies</li>
                    <li>• Government Authorities (where required by law)</li>
                    <li>• Financial Institutions for payment processing</li>
                  </ul>
                </div>

                {/* Data Security */}
                <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-yellow-600" />
                    5. Data Security
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    To keep your personal data safe, we use:
                  </p>
                  <ul className="text-gray-700 leading-relaxed space-y-2">
                    <li>• Secure servers and encrypted communications</li>
                    <li>• Limited staff access to sensitive data</li>
                    <li>• Regular monitoring to prevent unauthorized access</li>
                  </ul>
                </div>

                {/* Data Retention */}
                <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-yellow-600" />
                    6. Data Retention
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    We keep your data only as long as it is required by law or necessary for our services. Once it is no longer needed, the data is securely deleted or destroyed.
                  </p>
                </div>

                {/* Your Rights */}
                <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Eye className="w-5 h-5 mr-2 text-yellow-600" />
                    7. Your Rights
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    You have the right to:
                  </p>
                  <ul className="text-gray-700 leading-relaxed space-y-2">
                    <li>• Request access to your personal data</li>
                    <li>• Ask for correction of inaccurate information</li>
                    <li>• Request deletion of your data (where legally permissible)</li>
                    <li>• Withdraw consent for marketing communications</li>
                  </ul>
                </div>

                {/* Changes to Privacy Policy */}
                <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-yellow-600" />
                    8. Changes to Privacy Policy
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    We may update this Privacy Policy from time to time. Any changes will be posted on our website with the updated date.
                  </p>
                </div>

                {/* Contact Us */}
                <div className="bg-gradient-to-br from-yellow-500 to-amber-500 rounded-2xl p-6 text-white">
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <Phone className="w-5 h-5 mr-2" />
                    9. Contact Us
                  </h3>
                  <p className="mb-4">
                    For questions or concerns regarding this Privacy Policy, please contact us:
                  </p>
                  <div className="space-y-2 text-yellow-100">
                    <p className="font-semibold">Al-Imdad Travels (PVT) Ltd.</p>
                    <p>Since 2006 – Your Trusted Travel Partner</p>
                    <p>Phone: 021-34966410 / 11 | 021-34800090</p>
                    <p>Email: info@aitravelspk.com</p>
                    <p>Website: www.aitravels.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-16 bg-gradient-to-br from-yellow-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-yellow-200">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Your Privacy is Protected
              </h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                We take your privacy seriously and are committed to protecting your personal information. If you have any questions about our privacy practices, please don't hesitate to contact us.
              </p>
              <Button
                onClick={handleContactClick}
                variant="golden"
                size="lg"
                className="font-bold px-8 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Mail className="w-5 h-5 mr-2" />
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default PrivacyPolicy;
