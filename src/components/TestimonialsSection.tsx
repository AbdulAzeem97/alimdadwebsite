import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote, Heart, Award, Users, Globe, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      name: "Fatima Khan",
      location: "Karachi",
      service: "Umrah Package",
      rating: 5,
      text: "AL IMDAD TRAVELS handled our entire Umrah package flawlessly. From the visa process to the flights and hotel in Makkah, everything was top-notch. Special thanks to Brother Ahmed in the Hajj & Umrah department for his patience and guidance. May Allah reward them. Highly recommended for religious journeys.",
    },
    {
      name: "Ali Raza",
      location: "Lahore",
      service: "Domestic Flights",
      rating: 5,
      text: "بہت شاندار سروس۔ میں نے اپنے والدین کے لیے ڈومیسٹک فلائٹ کا ٹکٹ بک کروایا۔ انہوں نے فون پر ساری تفصیلات واضح طور پر بتائیں اور فوراً ٹکٹ ای میل کر دیا۔ قابل اعتماد ایجنٹ ہیں۔",
    },
    {
      name: "Ahmed Siddiqui",
      location: "Islamabad",
      service: "Study Abroad - Germany",
      rating: 5,
      text: "I was looking for guidance for my Master's in Germany. The study abroad team at AL IMDAD, especially Ms. Ayesha, was incredibly knowledgeable. They helped me with university shortlisting, the application process, and even the visa documentation. Their expertise made a complex process very smooth. I am now preparing to fly, all thanks to them!",
    },
    {
      name: "Zainab Malik",
      location: "Karachi",
      service: "Thailand Tour",
      rating: 5,
      text: "Booked a family tour to Thailand through their Visa & Tours department. They provided a perfect itinerary that suited our budget and preferences. The visa process was hassle-free, and the guide in Bangkok was great. A memorable trip, all well-organized.",
    },
    {
      name: "Bilal Hassan",
      location: "Multan",
      service: "Hajj Package",
      rating: 5,
      text: "حج کے لیے عمدہ انتظامات کیے۔ اللہ ان کو جزائے خیر دے۔ آمین۔",
    },
    {
      name: "Ayesha Sheikh",
      location: "Lahore",
      service: "International Flights",
      rating: 5,
      text: "Needed a last-minute ticket to Dubai for a business meeting. The international ticketing team found me the best possible fare and had the e-ticket in my inbox within an hour. Their efficiency is impressive! Will always use their services for my flights.",
    },
    {
      name: "Omer Farooq",
      location: "Islamabad",
      service: "UK Visit Visa",
      rating: 5,
      text: "Applied for my UK visit visa through AL IMDAD. The documentation support was meticulous. They prepared a strong file and guided me through the entire process. My visa was granted without any interview. Highly professional service.",
    },
    {
      name: "Hina Aslam",
      location: "Faisalabad",
      service: "Study Abroad - Canada",
      rating: 5,
      text: "بچے کے کینیڈا کے داخلے میں بہت مدد کی۔ اللہ ان کی کوششیں قبول کرے۔",
    },
    {
      name: "Saad Abdullah",
      location: "Karachi",
      service: "Multiple Services",
      rating: 5,
      text: "I've used multiple services from AL IMDAD – from student visas to family tickets. What stands out is their consistency. Every department is equally competent and customer-friendly. They are a one-stop solution for all travel needs. Keep up the great work!",
    },
    {
      name: "Maria Khan",
      location: "Lahore",
      service: "European Tour",
      rating: 5,
      text: "The European tour package was amazing! We visited France, Switzerland, and Italy. The hotels were clean, the transportation was comfortable, and the sightseeing was well-planned. Great value for money. Thank you, AL IMDAD TRAVELS!",
    },
    {
      name: "Usman Chandio",
      location: "Sindh",
      service: "Flight Booking",
      rating: 5,
      text: "Quick and reliable ticketing service. Prices are competitive.",
    },
    {
      name: "Sana Memon",
      location: "Karachi",
      service: "Schengen Visa",
      rating: 5,
      text: "As a working professional, I appreciate efficiency. The team at AL IMDAD understands that. They processed my Schengen visa for a business conference without any delays. Their follow-up was excellent. A truly professional agency.",
    },
    {
      name: "Faisal Iqbal",
      location: "Lahore",
      service: "Study Abroad - Australia",
      rating: 5,
      text: "انہوں نے میری آسٹریلین سٹوڈنٹ ویزا کے لیے بہت ہی عمدہ مشورہ دیا۔ ان کی رہنمائی بہت ہی practical تھی۔",
    },
    {
      name: "Rabia Abbas",
      location: "Islamabad",
      service: "Turkey Tour",
      rating: 5,
      text: "We were a group of friends planning a trip to Turkey. AL IMDAD TRAVELS customized a perfect 10-day itinerary for us, including Istanbul and Cappadocia. The entire process was seamless from booking to our return. The local guide was fantastic. Highly recommend their tour packages!",
    },
    {
      name: "Imran Yousufzai",
      location: "Peshawar",
      service: "International Flights",
      rating: 5,
      text: "Trustworthy and honest people. Got a great deal on my flight to Jeddah.",
    },
    {
      name: "Nadia Hussain",
      location: "Karachi",
      service: "Canada Immigration",
      rating: 5,
      text: "The immigration consultation for Canada was detailed and honest. They didn't make false promises but gave me a clear roadmap based on my profile. Their transparency is commendable. Now I am proceeding with my application with full confidence.",
    },
    {
      name: "Kamran Ali",
      location: "Lahore",
      service: "Canada Family Visa",
      rating: 5,
      text: "Used their services for my brother's family visit visa to Canada. The file was prepared with great attention to detail. The visa was approved in the first attempt. Thank you for your thorough work.",
    },
    {
      name: "Sara Khan",
      location: "Karachi",
      service: "Study Abroad - Turkey",
      rating: 5,
      text: "Study abroad department ki advice bohat achi thi. Unki waja se main Turkey mein parhne aa saki. Shukriya!",
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-12 bg-gradient-to-br from-gray-50 via-white to-yellow-50/30 relative overflow-hidden border-t-2 border-orange-400">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-8 -left-8 w-24 h-24 bg-gradient-to-br from-yellow-400/20 to-amber-400/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br from-orange-400/20 to-red-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-gradient-to-br from-yellow-400/10 to-amber-400/10 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-5 py-2 rounded-full text-sm font-bold mb-4 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 border-orange-400">
            <Sparkles className="w-3 h-3" />
            <span>Client Testimonials</span>
            <Sparkles className="w-3 h-3" />
          </div>
          <h2 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            What Our <span className="bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">Clients Say</span>
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Read the experiences of thousands of satisfied clients who trusted AL IMDAD TRAVELS 
            for their spiritual journeys and travel needs.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="text-center group">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 border-2 border-orange-400">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div className="text-xl lg:text-2xl font-bold text-gray-900 mb-1">10,000+</div>
            <div className="text-gray-600 font-semibold text-xs">Happy Pilgrims</div>
          </div>
          <div className="text-center group">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 border-2 border-orange-400">
              <Award className="w-5 h-5 text-white" />
            </div>
            <div className="text-xl lg:text-2xl font-bold text-gray-900 mb-1">15+</div>
            <div className="text-gray-600 font-semibold text-xs">Years Experience</div>
          </div>
          <div className="text-center group">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-amber-700 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 border-2 border-yellow-400">
              <Star className="w-5 h-5 text-white" />
            </div>
            <div className="text-xl lg:text-2xl font-bold text-gray-900 mb-1">4.9</div>
            <div className="text-yellow-600 font-semibold text-xs">Average Rating</div>
          </div>
          <div className="text-center group">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 border-2 border-orange-400">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div className="text-xl lg:text-2xl font-bold text-gray-900 mb-1">100%</div>
            <div className="text-yellow-600 font-semibold text-xs">Satisfaction Rate</div>
          </div>
        </div>

        {/* Testimonials Slider */}
        <div className="relative max-w-3xl mx-auto mb-12">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 flex items-center justify-center group border-2 border-orange-400"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700 group-hover:text-yellow-600 transition-colors" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 flex items-center justify-center group border-2 border-orange-400"
          >
            <ChevronRight className="w-5 h-5 text-gray-700 group-hover:text-yellow-600 transition-colors" />
          </button>

          {/* Slider Container */}
          <div className="overflow-hidden rounded-xl shadow-2xl border-2 border-orange-400">
            <div 
              className="flex transition-transform duration-800 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <Card className="border-0 bg-gradient-to-br from-white via-gray-50/50 to-yellow-50/30 backdrop-blur-sm mx-2">
                    <CardContent className="p-6 lg:p-8">
                      {/* Quote Icon */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-xl flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 border-2 border-orange-400">
                          <Quote className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex gap-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 drop-shadow-lg" />
                          ))}
                        </div>
                      </div>
                      
                      {/* Review Text */}
                      <div className="mb-8">
                        <p className="text-gray-700 leading-relaxed text-base lg:text-lg font-medium text-center italic">
                          "{testimonial.text}"
                        </p>
                      </div>
                      
                      {/* Customer Info */}
                      <div className="border-t border-gray-200 pt-6">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
                          <div className="text-center lg:text-left">
                            <h4 className="font-bold text-gray-900 text-lg lg:text-xl mb-1">{testimonial.name}</h4>
                            <div className="text-gray-600 font-semibold text-sm">{testimonial.location}</div>
                          </div>
                          <div className="text-center lg:text-right">
                            <div className="inline-block bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-orange-400">
                              {testimonial.service}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-6 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-gradient-to-r from-yellow-500 to-amber-500 scale-125 shadow-lg' 
                    : 'bg-gray-300 hover:bg-gray-400 hover:scale-110'
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-yellow-500 to-amber-500 rounded-xl p-6 lg:p-8 shadow-2xl max-w-2xl mx-auto relative overflow-hidden border-2 border-orange-400">
            <div className="absolute inset-0 bg-black/5"></div>
            <div className="relative z-10">
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-3">
                Ready to Create Your Own Success Story?
              </h3>
              <p className="text-yellow-100 text-base mb-4 max-w-xl mx-auto">
                Join thousands of satisfied clients and start your journey with AL IMDAD TRAVELS today.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button className="bg-white text-yellow-600 hover:bg-gray-100 px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl border-2 border-orange-400">
                  Book Your Journey
                </button>
                <button className="border-2 border-white text-white hover:bg-white hover:text-yellow-600 px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 transform hover:scale-105">
                  Get Free Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;