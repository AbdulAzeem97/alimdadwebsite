import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import BookingSection from "@/components/BookingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import TrustSection from "@/components/TrustSection";
import {
  Award,
  Trophy,
  Star,
  Users,
  Globe,
  Shield,
  TrendingUp,
  Crown,
  CheckCircle,
  Heart,
  Zap,
  Target,
  Calendar,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Sparkles,
  Gift,
  Rocket
} from "lucide-react";

// Business Highlights Component
const BusinessHighlights = () => {
  const highlights = [
    {
      icon: Trophy,
      title: "Industry Leader",
      value: "15+ Years",
      description: "Leading Hajj & Umrah services in Pakistan",
      color: "from-yellow-500 to-amber-500"
    },
    {
      icon: Users,
      title: "HAPPY CUSTOMERS",
      value: "50,000+",
      description: "Satisfied pilgrims served successfully",
      color: "from-yellow-600 to-amber-700"
    },
    {
      icon: Globe,
      title: "Global Reach",
      value: "25+ Countries",
      description: "International partnerships & networks",
      color: "from-amber-500 to-yellow-600"
    },
    {
      icon: Star,
      title: "Excellence Rating",
      value: "4.9/5",
      description: "Consistent 5-star customer reviews",
      color: "from-yellow-500 to-amber-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-yellow-600 via-amber-600 to-yellow-700 relative">
      {/* Black Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/70 to-black/80"></div>
      {/* Golden Pattern Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 via-transparent to-amber-500/10"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-500/30 to-amber-400/30 rounded-full border border-yellow-400/50 mb-6 backdrop-blur-lg">
            <Crown className="w-5 h-5 mr-2 text-yellow-400" />
            <span className="text-yellow-300 font-semibold">Business Excellence</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black mb-6">
            <span className="text-yellow-400">AL IMDAD TRAVELS</span> <span className="text-yellow-400">Achievements</span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">
            Discover why we're the trusted choice for Hajj and Umrah services in Pakistan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((highlight, index) => {
            const IconComponent = highlight.icon;
            const isExcellenceRating = highlight.title === "Excellence Rating";
            return (
              <div
                key={index}
                className={`group relative bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 border-2 transition-all duration-500 hover:scale-105 ${
                  isExcellenceRating 
                    ? 'shadow-2xl border-yellow-400 hover:shadow-yellow-500/25 ring-2 ring-yellow-400/50 hover:ring-yellow-400/75' 
                    : 'shadow-2xl border-gray-200 hover:border-yellow-400/50 hover:shadow-yellow-500/20'
                }`}
                style={{ 
                  boxShadow: isExcellenceRating 
                    ? '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 25px rgba(251, 191, 36, 0.15)' 
                    : '0 25px 50px -12px rgba(0, 0, 0, 0.25)' 
                }}
              >
                <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${highlight.color} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                {isExcellenceRating && (
                  <div className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
                    ⭐ TRUSTED
                  </div>
                )}
                <div className="text-center">
                  <h3 className="text-2xl font-black text-gray-800 mb-2">{highlight.value}</h3>
                  <h4 className="text-lg font-bold text-gray-700 mb-2">{highlight.title}</h4>
                  <p className="text-gray-600 text-sm">{highlight.description}.</p>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Awards & Recognition Component
const AwardsRecognition = () => {
  const awards = [
    {
      icon: Trophy,
      title: "Best Hajj Operator 2024",
      organization: "Pakistan Tourism Awards",
      year: "2024",
      description: "Recognized for exceptional service quality and customer satisfaction"
    },
    {
      icon: Award,
      title: "Excellence in Travel Services",
      organization: "Islamic Travel Awards",
      year: "2023",
      description: "Outstanding contribution to Islamic tourism and pilgrimage services"
    },
    {
      icon: Star,
      title: "Customer Choice Award",
      organization: "Travel Industry Association",
      year: "2023",
      description: "Highest customer satisfaction rating in the industry"
    },
    {
      icon: Crown,
      title: "Trusted Travel Partner",
      organization: "Saudi Tourism Authority",
      year: "2022",
      description: "Official recognition for reliable Hajj and Umrah services"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-yellow-600 to-amber-600 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-3 bg-white/10 rounded-full border border-white/20 backdrop-blur-lg mb-6">
            <Trophy className="w-5 h-5 mr-2 text-yellow-200" />
            <span className="text-yellow-100 font-semibold">Awards & Recognition</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black mb-6">
            Industry <span className="text-yellow-200">Recognition</span>
          </h2>
          <p className="text-lg lg:text-xl text-yellow-100/90 max-w-3xl mx-auto">
            Our commitment to excellence has been recognized by leading industry organizations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {awards.map((award, index) => {
            const IconComponent = award.icon;
            return (
              <div
                key={index}
                className="group bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:border-yellow-300/50 hover:bg-white/15 transition-all duration-500 hover:scale-105"
              >
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-2xl font-black text-white">{award.title}</h3>
                      <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">{award.year}</span>
                    </div>
                    <h4 className="text-lg font-bold text-yellow-200 mb-2">{award.organization}</h4>
                    <p className="text-yellow-100/80">{award.description}.</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Premium Features Component
const PremiumFeatures = () => {
  const features = [
    {
      icon: Shield,
      title: "100% Secure & Licensed",
      description: "Fully licensed by Government of Pakistan and Saudi authorities",
      color: "from-yellow-500 to-amber-500"
    },
    {
      icon: Users,
      title: "Expert Multilingual Team",
      description: "Professional staff fluent in Urdu, English, and Arabic",
      color: "from-yellow-600 to-amber-700"
    },
    {
      icon: Heart,
      title: "Personalized Care",
      description: "Individual attention and support throughout the journey",
      color: "from-amber-500 to-yellow-600"
    },
    {
      icon: Zap,
      title: "24/7 Support",
      description: "Round-the-clock assistance before, during, and after travel",
      color: "from-yellow-500 to-amber-500"
    },
    {
      icon: Target,
      title: "Guaranteed Success",
      description: "99.9% visa approval rate with our expert guidance",
      color: "from-yellow-500 to-amber-600"
    },
    {
      icon: Rocket,
      title: "Fast Processing",
      description: "Expedited visa processing and travel arrangements",
      color: "from-yellow-500 to-amber-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-500/20 to-amber-400/20 rounded-full border border-yellow-400/30 mb-6">
            <Sparkles className="w-5 h-5 mr-2 text-yellow-600" />
            <span className="text-yellow-700 font-semibold">Premium Features</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-800 mb-6">
            Why Choose <span className="text-yellow-600">AL IMDAD TRAVELS</span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the difference with our premium services and unmatched expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border-2 border-gray-100 hover:border-yellow-400/50 hover:shadow-2xl transition-all duration-500 hover:scale-105"
              >
                <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-black text-gray-800 mb-4 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{feature.description}.</p>
                <div className="mt-6 text-center">
                  <div className="inline-flex items-center text-yellow-600 font-semibold group-hover:text-yellow-700 transition-colors">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform text-yellow-500 group-hover:text-yellow-600" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Contact CTA Component
const ContactCTA = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us Now",
      value: "+92 21 111-800-600",
      action: "Call Now",
      color: "from-yellow-500 to-amber-500"
    },
    {
      icon: Mail,
      title: "Email Us",
      value: "info@alimdadtravels.com",
      action: "Send Email",
      color: "from-yellow-600 to-amber-700"
    },
    {
      icon: MapPin,
      title: "Visit Our Office",
      value: "Karachi, Pakistan",
      action: "Get Directions",
      color: "from-amber-500 to-yellow-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-3 bg-yellow-500/10 rounded-full border border-yellow-400/30 backdrop-blur-lg mb-6">
            <Gift className="w-5 h-5 mr-2 text-yellow-400" />
            <span className="text-yellow-300 font-semibold">Special Offer</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black mb-6">
            Ready to Start Your <span className="text-yellow-400">Memorable Journey?</span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Contact us today and get exclusive early bird discounts for Hajj, Umrah, and all our travel services.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {contactMethods.map((method, index) => {
            const IconComponent = method.icon;
            return (
              <div
                key={index}
                className="group bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:border-yellow-400/50 hover:bg-white/15 transition-all duration-500 hover:scale-105 text-center"
              >
                <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${method.color} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500 ${method.color.includes('gray') || method.color.includes('black') ? 'border border-yellow-500/30' : ''}`}>
                  <IconComponent className={`w-8 h-8 ${method.color.includes('gray') || method.color.includes('black') ? 'text-yellow-400' : 'text-white'}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{method.title}</h3>
                <p className="text-yellow-300 font-semibold mb-4">{method.value}</p>
                <button className="bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-6 py-3 rounded-xl font-bold hover:from-yellow-600 hover:to-amber-600 transition-all duration-300 hover:scale-105">
                  {method.action}
                </button>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <div className="bg-gradient-to-r from-yellow-500 to-amber-500 rounded-3xl p-8 max-w-4xl mx-auto">
            <h3 className="text-3xl font-black text-white mb-4">
              🎉 Limited Time Offer: Early Bird Discount
            </h3>
            <p className="text-xl text-white/90 mb-6">
              Register now and save up to 15% on all our Hajj, Umrah, and travel packages.
            </p>
            <button className="bg-white text-yellow-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105">
              <Calendar className="w-6 h-6 inline mr-2" />
              Book Your Spot Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <BusinessHighlights />
        <ServicesSection />
        <TrustSection />
        <AwardsRecognition />
        <PremiumFeatures />
        <BookingSection />
        <TestimonialsSection />
        <ContactCTA />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
};

export default Index;
