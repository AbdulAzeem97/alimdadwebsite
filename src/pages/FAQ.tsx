import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const faqData = [
    {
      question: "What services does Al-Imdad Travels provide?",
      answer: "Since 2006, we have been providing complete travel services, including: - Hajj & Umrah Packages - Student Visas (Study Abroad) - Visit & Tour Visas - Domestic & International Air Ticketing - Worldwide Hotel & Transfer Bookings - Insurance / Takaful for Travel Purpose"
    },
    {
      question: "Do you provide complete Hajj & Umrah packages?",
      answer: "Yes ✅ We provide complete Hajj & Umrah packages including: - Flights - Visa processing - Hotel accommodation - Transport - Ziyarat tours"
    },
    {
      question: "Which countries are available for student visas?",
      answer: "We provide consultancy for multiple destinations, including: - United Kingdom (UK) - United States of America (USA) - Canada - Australia - Europe (Germany, Italy, etc.) - Many other study destinations"
    },
    {
      question: "Which destinations do you cover for visit visas & tours?",
      answer: "We arrange visit visas and customized tour packages for: - Middle East - Turkey - Europe - Far East (Malaysia, Thailand, Singapore) - Worldwide destinations"
    },
    {
      question: "How can I book domestic or international tickets?",
      answer: "You can book your flights through: - Phone call - WhatsApp - Visiting our office ✅ We provide 24/7 ticketing support."
    },
    {
      question: "How long does visa processing take?",
      answer: "Visa processing depends on the country's rules and embassy requirements. Normally: - Visit Visa: 7–15 working days - Student Visa: 8–12 weeks - Umrah Visa: 2–5 working days"
    },
    {
      question: "Do you offer installment plans for packages?",
      answer: "Yes ✅ Selected Hajj & Umrah packages are available on easy installment/payment plans (Terms & Conditions apply)."
    },
    {
      question: "Where is your office located and what are the timings?",
      answer: "📍 Head Office Address: Ground Floor, Office #1, Plot # FL-4/10, Main Rashid Minhas Road, Near NIPA Chowrangi, Block 5, Gulshan-e-Iqbal, Karachi, Pakistan. 📍 Google Maps Location: https://goo.gl/maps/Y7N5jKX351E2 ⏰ Office Timings: Monday – Saturday: 11:00 AM to 8:00 PM (Sunday closed)"
    },
    {
      question: "Contact Details (Department-wise)",
      answer: "📚 Study Abroad & Immigration\n📱 0333 0221140\n📱 0330 0499584\n🔗 WhatsApp: wa.me/923330221140\n🔗 WhatsApp: wa.me/923300499584\n\n✈️ International & Domestic Tickets\n📱 0333 0221141\n📱 0333 0221142\n🔗 WhatsApp: wa.me/923330221141\n🔗 WhatsApp: wa.me/923330221142\n\n🕋 Hajj & Umrah\n📱 0333 0221143\n📱 0330 0499579\n📱 0330 0499581\n🔗 WhatsApp: wa.me/923330221143\n🔗 WhatsApp: wa.me/923300499579\n🔗 WhatsApp: wa.me/923300499581\n\n🌍 Visit Visas & Tours\n📱 0330 0499582\n📱 0330 0499584\n🔗 WhatsApp: wa.me/923300499584\n🔗 WhatsApp: wa.me/923300499582\n\n☎️ Landline (General Queries)\n021-34966410 / 11 | 021-34800090\n\n📧 Email Contacts\nticketing@aitravels.com\nstudyabroad@aitravels.com\nhajj.umrah@aitravels.com\nvisa.tours@aitravels.com\n\n🌐 Website: www.aitravels.com"
    }
  ];

  const handleContactClick = () => {
    window.location.href = '/contact';
  };

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/923330221141', '_blank');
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
              <HelpCircle className="w-6 h-6 mr-2 text-white" />
              <span className="text-white font-semibold">Frequently Asked Questions</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              How Can We <span className="text-yellow-200">Help You?</span>
            </h1>
            <p className="text-xl text-yellow-100 max-w-3xl mx-auto">
              Find answers to common questions about our services, booking process, and travel arrangements.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked <span className="text-yellow-600">Questions</span>
              </h2>
              <p className="text-lg text-gray-600">
                Everything you need to know about AL IMDAD TRAVELS services
              </p>
            </div>

            <div className="space-y-4">
              {faqData.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl border-2 border-yellow-200 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-yellow-50 transition-colors duration-300 rounded-2xl"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">
                      {item.question}
                    </h3>
                    {openItems.includes(index) ? (
                      <ChevronUp className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                    )}
                  </button>
                  {openItems.includes(index) && (
                    <div className="px-6 pb-6">
                      <div className="border-t border-yellow-200 pt-4">
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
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
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Still Have Questions?
              </h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Our expert team is here to help you with any specific questions about our services.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleWhatsAppClick}
                  className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Chat
                </Button>
                <Button
                  onClick={handleContactClick}
                  variant="golden"
                  size="lg"
                  className="font-bold px-8 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default FAQ;
