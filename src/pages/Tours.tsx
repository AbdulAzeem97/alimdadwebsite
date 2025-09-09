import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  MapPin, 
  Clock, 
  Users, 
  Star, 
  CheckCircle, 
  Camera, 
  Plane, 
  Calendar, 
  Mountain, 
  Building,
  Globe,
  Heart,
  Award,
  Shield,
  Sparkles,
  Navigation,
  Car,
  Utensils,
  Wifi,
  Coffee,
  Sun,
  ArrowRight,
  Phone,
  Mail,
  Zap,
  TrendingUp,
  Gift,
  Target
} from "lucide-react";

const Tours = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeCountry, setActiveCountry] = useState(0);

  const destinations = [
    {
      country: "Malaysia",
      flag: "🇲🇾",
      image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      description: "Experience the perfect blend of modern cities and traditional culture",
      packages: [
        {
          name: "Kuala Lumpur Explorer",
          duration: "5 Days / 4 Nights",
          price: "PKR 120,000",
          originalPrice: "PKR 140,000",
          savings: "Save 14%",
          rating: 4.8,
          reviews: 245,
          highlights: ["Petronas Towers", "Genting Highlands", "Batu Caves", "KL Tower"],
          includes: ["Round-trip Flights", "4* Hotels", "City Tours", "Daily Breakfast", "Airport Transfers"],
          badge: "BESTSELLER"
        },
        {
          name: "Malaysia Complete Adventure",
          duration: "8 Days / 7 Nights", 
          price: "PKR 180,000",
          originalPrice: "PKR 220,000",
          savings: "Save 18%",
          rating: 4.9,
          reviews: 189,
          highlights: ["Kuala Lumpur", "Langkawi Beaches", "Penang Heritage", "Cameron Highlands"],
          includes: ["Round-trip Flights", "5* Hotels", "All Tours", "All Meals", "Domestic Flights", "Luxury Transfers"],
          badge: "PREMIUM"
        }
      ]
    },
    {
      country: "Singapore",
      flag: "🇸🇬",
      image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2052&q=80",
      description: "Discover the Lion City's futuristic skyline and rich heritage",
      packages: [
        {
          name: "Singapore Highlights",
          duration: "4 Days / 3 Nights",
          price: "PKR 140,000",
          originalPrice: "PKR 160,000",
          savings: "Save 12%",
          rating: 4.7,
          reviews: 312,
          highlights: ["Marina Bay Sands", "Universal Studios", "Gardens by the Bay", "Sentosa Island"],
          includes: ["Round-trip Flights", "4* Hotels", "Theme Park Tickets", "City Tour", "Breakfast"],
          badge: "POPULAR"
        },
        {
          name: "Singapore Luxury Experience",
          duration: "6 Days / 5 Nights",
          price: "PKR 200,000",
          originalPrice: "PKR 250,000",
          savings: "Save 20%",
          rating: 4.9,
          reviews: 156,
          highlights: ["All Major Attractions", "Night Safari", "River Safari", "Exclusive Shopping Tours"],
          includes: ["Business Class Flights", "5* Hotels", "All Attractions", "Fine Dining", "Private Transfers"],
          badge: "LUXURY"
        }
      ]
    },
    {
      country: "Thailand",
      flag: "🇹🇭",
      image: "https://images.unsplash.com/photo-1528181304800-259b08848526?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      description: "Land of smiles with stunning beaches and ancient temples",
      packages: [
        {
          name: "Bangkok Pattaya Classic",
          duration: "6 Days / 5 Nights",
          price: "PKR 110,000",
          originalPrice: "PKR 130,000",
          savings: "Save 15%",
          rating: 4.6,
          reviews: 428,
          highlights: ["Grand Palace Bangkok", "Floating Market", "Pattaya Beach", "Coral Island"],
          includes: ["Round-trip Flights", "3* Hotels", "City Tours", "Some Meals", "Transfers"],
          badge: "VALUE"
        },
        {
          name: "Thailand Paradise Complete",
          duration: "10 Days / 9 Nights",
          price: "PKR 170,000",
          originalPrice: "PKR 210,000",
          savings: "Save 19%",
          rating: 4.8,
          reviews: 267,
          highlights: ["Bangkok Temples", "Pattaya Adventures", "Phuket Beaches", "Phi Phi Islands"],
          includes: ["Round-trip Flights", "4* Hotels", "All Tours", "Most Meals", "Island Hopping", "Spa Sessions"],
          badge: "ADVENTURE"
        }
      ]
    }
  ];

  const tourFeatures = [
    {
      title: "Expert Local Guides",
      description: "Certified guides with deep cultural knowledge",
      icon: Users,
      color: "from-yellow-500 to-amber-500"
    },
    {
      title: "Luxury Accommodations",
      description: "Handpicked 3-5 star hotels and resorts",
      icon: Building,
      color: "from-yellow-500 to-amber-500"
    },
    {
      title: "Seamless Transfers",
      description: "Airport pickups and comfortable transportation",
      icon: Car,
      color: "from-yellow-500 to-amber-500"
    },
    {
      title: "Memorable Experiences",
      description: "Curated activities and photo opportunities",
      icon: Camera,
      color: "from-yellow-500 to-amber-500"
    }
  ];

  const whyChooseUs = [
    "15+ years of international tour expertise",
    "Competitive prices with maximum value",
    "24/7 customer support during travel",
    "Visa assistance and documentation help",
    "Flexible payment plans available",
    "Comprehensive travel insurance included",
    "Professional multilingual tour managers",
    "Halal food arrangements guaranteed"
  ];

  const specialOffers = [
    {
      title: "Early Bird Special",
      description: "Book 2 months in advance",
      discount: "10% OFF",
      color: "from-yellow-500 to-amber-500",
      icon: Calendar
    },
    {
      title: "Group Discount",
      description: "Groups of 8+ travelers",
      discount: "15% OFF", 
      color: "from-yellow-500 to-amber-500",
      icon: Users
    },
    {
      title: "Family Package",
      description: "Special rates for families",
      discount: "12% OFF",
      color: "from-yellow-500 to-amber-500",
      icon: Heart
    },
    {
      title: "Honeymoon Special",
      description: "Romantic getaway packages",
      discount: "20% OFF",
      color: "from-yellow-500 to-amber-500",
      icon: Sparkles
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    
    const countryInterval = setInterval(() => {
      setActiveCountry((prev) => (prev + 1) % destinations.length);
    }, 5000);

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      clearInterval(countryInterval);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const Badge = ({ children, className }) => (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${className}`}>
      {children}
    </span>
  );

  const Card = ({ children, className }) => (
    <div className={`bg-white rounded-lg shadow-lg ${className}`}>
      {children}
    </div>
  );

  const CardHeader = ({ children, className }) => (
    <div className={`px-6 py-4 ${className}`}>
      {children}
    </div>
  );

  const CardContent = ({ children, className }) => (
    <div className={`px-6 pb-6 ${className}`}>
      {children}
    </div>
  );

  const CardTitle = ({ children, className }) => (
    <h3 className={`font-bold ${className}`}>
      {children}
    </h3>
  );

  const CardDescription = ({ children, className }) => (
    <p className={`text-gray-600 ${className}`}>
      {children}
    </p>
  );

  const Button = ({ children, className, onClick, ...props }) => (
    <button 
      className={`inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
     <Header/>
    
      {/* Ultra Premium Hero Section - Optimized for Viewport */}
      <section className="relative min-h-[calc(100vh-120px)] md:min-h-[calc(100vh-140px)] flex items-center overflow-hidden">
        {/* Dynamic Background with Parallax */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=2835&q=80')`,
              transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * -0.02}px) scale(1.05)`
            }}
          >
            {/* Sophisticated Gradient Overlay */}
            <div 
              className="absolute inset-0 transition-all duration-3000"
              style={{
                background: `linear-gradient(135deg, 
                            hsla(45, 85%, 25%, 0.92) 0%,
                            hsla(45, 90%, 35%, 0.85) 25%,
                            hsla(45, 75%, 30%, 0.88) 50%,
                            hsla(45, 80%, 28%, 0.90) 75%,
                            hsla(45, 85%, 25%, 0.92) 100%)`
              }}
            />
            
            {/* Animated Light Effects */}
            <div 
              className="absolute inset-0 opacity-40 transition-all duration-4000"
              style={{
                background: `radial-gradient(circle at ${60 + mousePosition.x * 0.3}% ${40 + mousePosition.y * 0.3}%, 
                            hsla(45, 95%, 55%, 0.4) 0%,
                            hsla(45, 85%, 45%, 0.2) 30%,
                            transparent 60%)`
              }}
            />
          </div>

          {/* Floating Travel Elements */}
          <div className="absolute inset-0">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-bounce"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 15}s`,
                  animationDuration: `${20 + Math.random() * 15}s`
                }}
              >
                {i % 4 === 0 && <Plane className="w-6 h-6 text-yellow-300/30 rotate-45" />}
                {i % 4 === 1 && <Globe className="w-5 h-5 text-yellow-300/25" />}
                {i % 4 === 2 && <Mountain className="w-5 h-5 text-yellow-300/35" />}
                {i % 4 === 3 && <Camera className="w-5 h-5 text-yellow-300/30" />}
              </div>
            ))}
          </div>
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 relative z-12">
          <div className={`text-center text-white space-y-12 transition-all duration-2000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            
            {/* Premium Service Badge */}
            <div className="mt-10 inline-flex items-center px-14 py-5 bg-gradient-to-r from-yellow-500/25 via-yellow-400/35 to-yellow-500/25 rounded-full border-2 border-yellow-400/50 backdrop-blur-3xl shadow-2xl hover:shadow-yellow-400/20 transition-all duration-700 hover:scale-110">
  <Globe className="w-8 h-8 mr-4 text-yellow-200 animate-spin" style={{ animationDuration: '12s' }} />
  <span className="text-yellow-100 font-black text-2xl lg:text-3xl tracking-wide">Premium International Tours</span>
  <Mountain className="w-10 h-8 ml-4 text-yellow-200 animate-pulse" />
</div>

            {/* Ultra Premium Main Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.85] tracking-tighter">
              <div className="relative inline-block mb-4">
                <span 
                  className="bg-clip-text text-transparent drop-shadow-2xl"
                  style={{
                    background: 'linear-gradient(135deg, hsl(0, 0%, 100%) 0%, hsl(45, 95%, 75%) 25%, hsl(0, 0%, 100%) 50%, hsl(45, 90%, 80%) 75%, hsl(0, 0%, 100%) 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text'
                  }}
                >
                  EXPLORE
                </span>
                <div 
                  className="absolute -inset-8 blur-3xl -z-10 animate-pulse"
                  style={{
                    background: 'radial-gradient(ellipse, hsla(0, 0%, 100%, 0.4), transparent 70%)'
                  }}
                />
              </div>
              <br />
              <div className="relative inline-block mb-4">
                <span 
                  className="bg-clip-text text-transparent"
                  style={{
                    background: 'linear-gradient(135deg, hsl(45, 90%, 60%), hsl(45, 100%, 70%), hsl(45, 85%, 55%), hsl(45, 95%, 65%))',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0 0 40px hsl(45, 85%, 55%, 0.6))'
                  }}
                >
                  AMAZING
                </span>
                <Sparkles className="absolute -top-6 -right-6 w-16 h-16 text-yellow-400 animate-pulse" />
              </div>
              <br />
              <div className="relative inline-block">
                <span 
                  className="bg-clip-text text-transparent drop-shadow-2xl"
                  style={{
                    background: 'linear-gradient(135deg, hsl(0, 0%, 100%) 0%, hsl(45, 95%, 75%) 30%, hsl(0, 0%, 100%) 60%, hsl(45, 90%, 80%) 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text'
                  }}
                >
                  DESTINATIONS
                </span>
                <Camera className="absolute -bottom-4 -left-8 w-12 h-12 text-yellow-400 animate-bounce" />
              </div>
            </h1>

            {/* Enhanced Subtitle */}
            <div className="space-y-6 max-w-5xl mx-auto">
              <p className="text-xl lg:text-2xl text-white/95 font-medium leading-relaxed">
                Discover the enchanting beauty of{' '}
                <span 
                  className="font-bold"
                  style={{ color: 'hsl(45, 95%, 75%)' }}
                >
                  Malaysia, Singapore & Thailand
                </span>
                <br />
                with our expertly crafted tour packages
              </p>
              <p className="text-lg lg:text-xl text-white/80">
                Create unforgettable memories with{' '}
                <span className="font-semibold text-yellow-300">AL IMDAD TRAVELS</span>
              </p>
            </div>

            {/* Premium Stats */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
  <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto py-8">
    <div className="text-center">
      <div className="text-3xl lg:text-4xl font-black text-white mb-2">15+</div>
      <div className="text-white/70 text-sm lg:text-base font-semibold">Years Experience</div>
    </div>
    <div className="text-center border-x border-white/30">
      <div className="text-3xl lg:text-4xl font-black text-yellow-400 mb-2">1000+</div>
      <div className="text-white/70 text-sm lg:text-base font-semibold">Happy Travelers</div>
    </div>
    <div className="text-center">
      <div className="text-3xl lg:text-4xl font-black text-white mb-2">3</div>
      <div className="text-white/70 text-sm lg:text-base font-semibold">Amazing Countries</div>
    </div>
  </div>
</div>


            {/* Premium Action Buttons */}
            <div className="flex flex-wrap gap-6 justify-center pt-6">
              <Button 
                className="px-8 py-4 text-lg font-black bg-white text-gray-800 hover:bg-white/90 hover:scale-110 transition-all duration-500 rounded-2xl shadow-2xl group"
                style={{
                  boxShadow: '0 25px 80px -15px hsl(0, 0%, 100%, 0.4)'
                }}
                onClick={() => {}}
              >
                <Camera className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                Explore Our Tours
                <Sparkles className="w-5 h-5 ml-3 animate-pulse" />
              </Button>
              <Button 
                className="px-8 py-4 text-lg font-black bg-gradient-to-r from-yellow-500 to-yellow-400 hover:from-yellow-600 hover:to-yellow-500 text-white hover:scale-110 transition-all duration-500 rounded-2xl shadow-2xl border-2 border-yellow-300/50 group"
                style={{
                  boxShadow: '0 25px 80px -15px hsl(45, 85%, 55%, 0.4)'
                }}
                onClick={() => {}}
              >
                <Calendar className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                Book Your Adventure
                <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="pt-12">
              <p className="text-white/60 text-base mb-4">Trusted by thousands of travelers worldwide</p>
              <div className="flex justify-center items-center space-x-2">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-5 h-5 text-yellow-400 fill-current animate-pulse" 
                    style={{animationDelay: `${i * 300}ms`}} 
                  />
                ))}
                <span className="ml-3 text-white/90 font-bold text-lg">4.9/5 Excellence Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Tour Packages Section */}
      <section className="py-26 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          
          {/* Section Header */}
          <div className={`text-center space-y-6 mb-20 transition-all duration-1500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-500/20 to-yellow-400/20 rounded-full border border-yellow-400/30">
              <MapPin className="w-5 h-5 mr-2 text-yellow-600" />
              <span className="text-yellow-700 font-semibold">Our Destinations</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-800">
              Tour <span className="text-yellow-600">Packages</span>
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our carefully curated international tour packages designed for unforgettable experiences
            </p>
          </div>
          
          {/* Destination Packages */}
          {destinations.map((destination, index) => (
            <div key={index} className={`mb-24 transition-all duration-1500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`} style={{transitionDelay: `${index * 200}ms`}}>
              
              {/* Country Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center space-x-6 mb-6 p-6 bg-white rounded-3xl shadow-xl border-2 border-gray-100 hover:shadow-2xl transition-all duration-500 hover:scale-105">
                  <span className="text-6xl animate-bounce">{destination.flag}</span>
                  <div className="text-left">
                    <h3 className="text-3xl lg:text-4xl font-black text-gray-800 mb-2">{destination.country}</h3>
                    <p className="text-base text-gray-600 max-w-md">{destination.description}</p>
                  </div>
                </div>
              </div>
              
              {/* Package Cards */}
              <div className="grid lg:grid-cols-2 gap-8">
                {destination.packages.map((pkg, pkgIndex) => (
                  <Card key={pkgIndex} className="group hover:shadow-2xl transition-all duration-500 hover:scale-105 overflow-hidden border-2 border-gray-100 hover:border-yellow-400/50 rounded-3xl">
                    
                    {/* Package Image Header */}
                    <div className="relative h-64 overflow-hidden">
                      <div 
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                        style={{ backgroundImage: `url('${destination.image}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      
                      {/* Package Badge */}
                      <div className="absolute top-4 right-4">
                        <Badge 
                          className={`text-white font-bold px-4 py-2 text-sm ${
                            pkg.badge === 'BESTSELLER' ? 'bg-gradient-to-r from-yellow-500 to-amber-400' :
                            pkg.badge === 'PREMIUM' ? 'bg-gradient-to-r from-gray-800 to-gray-600' :
                            pkg.badge === 'LUXURY' ? 'bg-gradient-to-r from-amber-500 to-yellow-400' :
                            pkg.badge === 'POPULAR' ? 'bg-gradient-to-r from-orange-500 to-orange-400' :
                            pkg.badge === 'VALUE' ? 'bg-gradient-to-r from-orange-500 to-orange-400' :
                            'bg-gradient-to-r from-yellow-600 to-amber-600'
                          } animate-pulse`}
                        >
                          {pkg.badge}
                        </Badge>
                      </div>

                      {/* Price Tag */}
                      <div className="absolute bottom-4 left-4">
                        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                          <div className="text-2xl font-black text-gray-800">{pkg.price}</div>
                          <div className="text-sm text-gray-500 line-through">{pkg.originalPrice}</div>
                          <div className="text-sm font-bold text-green-600">{pkg.savings}</div>
                        </div>
                      </div>
                    </div>

                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-2xl font-black text-gray-800">{pkg.name}</CardTitle>
                        <div className="flex items-center space-x-1">
                          <Star className="w-5 h-5 text-yellow-400 fill-current" />
                          <span className="font-bold text-gray-800">{pkg.rating}</span>
                          <span className="text-gray-500 text-sm">({pkg.reviews})</span>
                        </div>
                      </div>
                      <CardDescription className="text-base">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <Clock className="w-5 h-5 text-yellow-600" />
                            <span className="font-semibold">{pkg.duration}</span>
                          </div>
                        </div>
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="space-y-8">
                      
                      {/* Tour Highlights */}
                      <div>
                        <h4 className="font-black text-lg mb-4 flex items-center text-gray-800">
                          <Mountain className="w-5 h-5 mr-2 text-yellow-600" />
                          Tour Highlights
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          {pkg.highlights.map((highlight, idx) => (
                            <div key={idx} className="flex items-center space-x-2 p-2 rounded-xl hover:bg-yellow-50 transition-colors">
                              <CheckCircle className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                              <span className="text-sm font-semibold text-gray-700">{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Package Includes */}
                      <div>
                        <h4 className="font-black text-lg mb-4 flex items-center text-gray-800">
                          <Star className="w-5 h-5 mr-2 text-yellow-600" />
                          Package Includes
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {pkg.includes.map((include, idx) => (
                            <Badge 
                              key={idx} 
                              className="bg-gradient-to-r from-yellow-100 to-yellow-50 text-yellow-800 border border-yellow-300 px-3 py-1 text-xs font-semibold hover:from-yellow-200 hover:to-yellow-100 transition-colors"
                            >
                              {include}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      {/* Premium Book Button */}         
                      <Button 
                        className={`w-full h-14 text-lg font-black rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 group ${
                          pkgIndex === 1 
                            ? 'bg-gradient-to-r from-yellow-500 to-yellow-400 hover:from-yellow-600 hover:to-yellow-500 text-white border-0' 
                            : 'bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-900 hover:to-gray-800 text-white border-0'
                        }`}
                        style={{
                          boxShadow: pkgIndex === 1 
                            ? '0 20px 60px -10px hsl(45, 85%, 55%, 0.4)' 
                            : '0 20px 60px -10px rgba(0,0,0,0.3)'
                        }}
                      >
                        <Camera className="w-5 h-5 mr-3 animate-pulse" />
                        Book This Amazing Tour
                        <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tour Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-gray-800 mb-6">
              Why Choose <span className="text-yellow-600">AL IMDAD TRAVELS</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Experience the difference with our premium travel services and exceptional attention to detail
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {tourFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div 
                  key={index} 
                  className="text-center p-8 rounded-3xl bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100 hover:border-yellow-400/50 hover:shadow-2xl transition-all duration-500 hover:scale-105 group"
                >
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-black text-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>

          {/* Why Choose Us List */}
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-3xl p-12">
            <h3 className="text-3xl font-black text-gray-800 mb-8 text-center">
              Our Commitment to Excellence
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {whyChooseUs.map((item, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 rounded-xl hover:bg-yellow-200/50 transition-colors">
                  <CheckCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                  <span className="font-semibold text-gray-800">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-500/20 to-amber-400/20 rounded-full border border-yellow-400/30 mb-6">
              <Gift className="w-5 h-5 mr-2 text-yellow-600" />
              <span className="text-yellow-700 font-semibold">Special Offers</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-800 mb-6">
              Exclusive <span className="text-yellow-600">Discounts</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Take advantage of our exclusive offers and save on your dream vacation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialOffers.map((offer, index) => {
              const IconComponent = offer.icon;
              return (
                <Card 
                  key={index} 
                  className="text-center p-8 hover:shadow-2xl transition-all duration-500 hover:scale-105 border-2 border-gray-100 hover:border-yellow-400/50 rounded-3xl overflow-hidden group"
                >
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${offer.color} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-black text-gray-800 mb-3">{offer.title}</h3>
                  <p className="text-gray-600 mb-4">{offer.description}</p>
                  <div className={`text-3xl font-black bg-gradient-to-r ${offer.color} bg-clip-text text-transparent`}>
                    {offer.discount}
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-16">
            <Button
              className="px-12 py-4 text-xl font-black bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white hover:scale-110 transition-all duration-500 rounded-2xl shadow-2xl group"
              onClick={() => { /* Add call action here if needed */ }}
            >
              <Phone className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
              Call Now to Book
              <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center text-white space-y-8">
            <h2 className="text-4xl lg:text-5xl font-black">
              Ready to Start Your <span className="text-yellow-400">Adventure?</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Contact us today and let our travel experts create the perfect itinerary for your dream vacation
            </p>
            
            <div className="flex flex-wrap gap-8 justify-center pt-8">
              <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6">
                <Phone className="w-8 h-8 text-yellow-400" />
                <div className="text-left">
                  <div className="text-gray-300 text-sm">Call us now</div>
                  <div className="text-white font-bold text-xl">+92 300 1234567</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-6">
                <Mail className="w-8 h-8 text-yellow-400" />
                <div className="text-left">
                  <div className="text-gray-300 text-sm">Email us</div>
                  <div className="text-white font-bold text-xl">info@alimdadtravels.com</div>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <Button
                className="px-12 py-4 text-xl font-black bg-gradient-to-r from-yellow-500 to-yellow-400 hover:from-yellow-600 hover:to-yellow-500 text-white hover:scale-110 transition-all duration-500 rounded-2xl shadow-2xl group"
                onClick={() => {}}
              >
                <Calendar className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
                Book Your Tour Today
                <Sparkles className="w-6 h-6 ml-3 animate-pulse" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Tours;