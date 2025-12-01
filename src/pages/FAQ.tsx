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

  const faqData: Array<{
    question: string;
    answer: string;
    hasMap?: boolean;
    mapUrl?: string;
  }> = [
    {
      question: "What services does Al-Imdad Travels provide?",
      answer: `Established in 2006, Al-Imdad Travels offers comprehensive travel solutions:

• Hajj & Umrah Packages
• Student Visa Consultancy
• Visit & Tour Visa Services
• Domestic & International Flight Bookings
• Global Hotel Reservations
• Airport Transfer Services
• Travel Insurance & Takaful`
    },
    {
      question: "Do you provide complete Hajj & Umrah packages?",
      answer: `Yes, we offer comprehensive Hajj & Umrah packages that include:

• Round-trip flight bookings
• Complete visa processing assistance
• Hotel accommodation near Haram
• Transportation services
• Guided Ziyarat tours
• 24/7 support throughout your journey`
    },
    {
      question: "Which countries are available for student visas?",
      answer: `Our student visa consultancy covers major educational destinations:

• United Kingdom
• United States of America
• Canada
• Australia
• Germany, Italy, and other European countries
• Additional study destinations based on requirements

We provide guidance on course selection, university applications, and visa documentation.`
    },
    {
      question: "Which destinations do you cover for visit visas & tours?",
      answer: `We facilitate visit visas and custom tour packages to:

• Middle East (Saudi Arabia, UAE, Qatar, etc.)
• Turkey
• Europe (various countries)
• Southeast Asia (Malaysia, Thailand, Singapore)
• Global destinations worldwide

Our team creates personalized itineraries tailored to your preferences and budget.`
    },
    {
      question: "How can I book domestic or international tickets?",
      answer: `Flight bookings can be made through multiple channels:

• Phone consultations
• WhatsApp messaging
• In-person visits to our office

We offer round-the-clock ticketing support to ensure you find the best available fares and convenient schedules.`
    },
    {
      question: "How long does visa processing take?",
      answer: `Processing times vary by destination and visa type:

• Visit Visas: 7-15 working days
• Student Visas: 8-12 weeks
• Umrah Visa: 2-5 working days

These timelines depend on embassy requirements, document completeness, and seasonal demand. Our team keeps clients updated throughout the process.`
    },
    {
      question: "Do you offer installment plans for packages?",
      answer: `Yes, selected Hajj & Umrah packages include flexible payment options:

• Easy installment plans available
• Structured payment schedules
• Terms and conditions apply

Please contact our team to discuss available payment plans and find an option that works for you.`
    },
    {
      question: "Where is your office located and what are the timings?",
      hasMap: true,
      answer: `Our Head Office is located at:

Ground Floor, Office #1
Plot # FL-4/10, Main Rashid Minhas Road
Near NIPA Chowrangi, Block 5
Gulshan-e-Iqbal, Karachi, Pakistan

Office Timings:
Monday to Saturday: 11:00 AM - 8:00 PM
Sunday: Closed`,
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.1234567890123!2d67.0950648!3d24.9197337!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb338ccc58cfddb%3A0x70190a2c3a7d667f!2sAL%20IMDAD%20TRAVELS%20PVT%20LTD%20(BUKHARI%20TRAVELS)!5e0!3m2!1sen!2spk!4v1234567890123!5m2!1sen!2spk"
    },
    {
      question: "Contact Details (Department-wise)",
      answer: `STUDY ABROAD & IMMIGRATION
Phone: 0333 0221140, 0330 0499584
WhatsApp: wa.me/923330221140, wa.me/923300499584

TICKETING SERVICES (Domestic & International)
Phone: 0333 0221141, 0333 0221142
WhatsApp: wa.me/923330221141, wa.me/923330221142

HAJJ & UMRAH SERVICES
Phone: 0333 0221143, 0330 0499579, 0330 0499581
WhatsApp: wa.me/923330221143, wa.me/923300499579, wa.me/923300499581

VISIT VISAS & TOURS
Phone: 0330 0499582, 0330 0499584
WhatsApp: wa.me/923300499584, wa.me/923300499582

LANDLINE (General Inquiries)
021-34966410 / 11 | 021-34800090

EMAIL ADDRESSES
ticketing@aitravels.com
studyabroad@aitravels.com
hajj.umrah@aitravels.com
visa.tours@aitravels.com

Website: www.aitravels.com`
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
                        {item.hasMap && item.mapUrl && (
                          <div className="mt-6">
                            <div className="rounded-lg overflow-hidden shadow-lg border border-gray-200">
                              <iframe
                                src={item.mapUrl}
                                width="100%"
                                height="300"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full"
                                title="Al Imdad Travels Location"
                              />
                            </div>
                            <a
                              href="https://goo.gl/maps/Y7N5jKX351E2"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center mt-3 text-yellow-600 hover:text-yellow-700 font-medium transition-colors"
                            >
                              <MapPin className="w-4 h-4 mr-2" />
                              Open in Google Maps
                            </a>
                          </div>
                        )}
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
