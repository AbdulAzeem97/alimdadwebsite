import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Plane,
  Calendar,
  Users,
  MapPin,
  Search,
  ArrowRight,
  Star,
  Shield,
  Clock,
  Award,
  Sparkles,
  Globe,
  Heart,
  Zap,
  ArrowLeftRight,
  User,
  Baby,
  PlusCircle,
  MinusCircle,
  Navigation,
  ChevronLeft,
  ChevronRight,
  Send,
  Ticket,
  Luggage,
  Megaphone,
  CreditCard,
  Map,
  MessageCircle,
  Mail,
  Phone,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroImage from "@/assets/istockphoto-155439315-1024x1024.jpg";

// Utility function for passenger labels
const getPassengerLabel = (count: number): string => {
  if (count > 1) {
    return `${count} Passengers`;
  } else if (count === 1) {
    return '1 Passenger';
  } else {
    return '0 Passengers';
  }
};

// Advanced Section Data
const services = [
  {
    icon: Ticket,
    title: "Instant E-Tickets",
    description: "Receive your flight tickets instantly via email and SMS.",
    bgColor: "bg-yellow-500",
  },
  {
    icon: Luggage,
    title: "Baggage Information",
    description: "Clear and concise details on baggage allowances for your flight.",
    bgColor: "bg-yellow-500",
  },
  {
    icon: Megaphone,
    title: "Flight Alerts",
    description: "Get real-time updates on your flight status, delays, and gate changes.",
    bgColor: "bg-yellow-500",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Your transactions are protected with industry-leading encryption.",
    bgColor: "bg-yellow-500",
  },
];

const testimonials = [
  {
    name: "Muhammad Ali",
    location: "Karachi, Pakistan",
    quote: "Booking my Hajj flight was seamless and stress-free. The team at AL IMDAD TRAVELS was incredibly helpful!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  },
  {
    name: "Ayesha Khan",
    location: "Lahore, Pakistan",
    quote: "Found an amazing deal for my trip to Dubai. The platform is so easy to use and the prices are unbeatable.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026708c",
  },
  {
    name: "Omar Farooq",
    location: "Islamabad, Pakistan",
    quote: "Their 24/7 support is top-notch. I had an issue late at night and they resolved it within minutes. Highly recommended!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026709d",
  },
];

// Main Tickets Component
export default function Tickets() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [tripType, setTripType] = useState<'oneway' | 'roundtrip' | 'multicity'>('roundtrip');
  const [passengers, setPassengers] = useState<{ adults: number; children: number; infants: number }>({ adults: 1, children: 0, infants: 0 });
  const [showPassengers, setShowPassengers] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [currentDeal, setCurrentDeal] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isFormVisible, setIsFormVisible] = useState(false);

  // HD Hero Images for Slider
  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Premium Flight Services',
      subtitle: 'Experience luxury in the skies'
    },
    {
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      title: 'Best Flight Deals',
      subtitle: 'Unbeatable prices worldwide'
    },
    {
      image: heroImage,
      title: 'Hajj & Umrah Flights',
      subtitle: 'Sacred journey made easy'
    },
   
  ];

  const features = [
    {
      icon: Shield,
      title: "Best Price Guarantee",
      desc: "We match any lower price",
      color: "hsl(45, 90%, 55%)"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      desc: "Round the clock assistance",
      color: "hsl(140, 60%, 50%)"
    },
    {
      icon: Award,
      title: "Trusted Partners",
      desc: "Premium airline partnerships",
      color: "hsl(220, 60%, 50%)"
    },
    {
      icon: Star,
      title: "VIP Treatment",
      desc: "Priority booking & support",
      color: "hsl(280, 60%, 50%)"
    }
  ];

  const hotDeals = [
    { from: "Karachi", to: "Jeddah", price: "PKR 85,000", save: "15%", duration: "3h 30m", badge: "HOT" },
    { from: "Karachi", to: "Riyadh", price: "PKR 90,000", save: "20%", duration: "4h 15m", badge: "BEST" },
    { from: "Lahore", to: "Jeddah", price: "PKR 95,000", save: "12%", duration: "5h 45m", badge: "NEW" }
  ];

  const airlines = [
    { name: "PIA", icon: Plane, routes: "Direct flights", rating: 4.2 },
    { name: "Saudi Airlines", icon: Star, routes: "Premium service", rating: 4.5 },
    { name: "Emirates", icon: Globe, routes: "Via Dubai", rating: 4.8 },
    { name: "Qatar Airways", icon: Award, routes: "Via Doha", rating: 4.7 },
    { name: "Turkish Airlines", icon: Shield, routes: "Via Istanbul", rating: 4.6 },
    { name: "Etihad", icon: Sparkles, routes: "Via Abu Dhabi", rating: 4.4 }
  ];

  const getTotalPassengers = () => {
    return passengers.adults + passengers.children + passengers.infants;
  };

  const updatePassengers = (type: 'adults' | 'children' | 'infants', operation: 'add' | 'subtract') => {
    setPassengers(prev => ({
      ...prev,
      [type]: operation === 'add'
        ? prev[type] + 1
        : Math.max(type === 'adults' ? 1 : 0, prev[type] - 1)
    }));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };
  
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    setIsVisible(true);
    setIsFormVisible(true);

    // Auto-advance slider
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    const featureInterval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 3000);

    const dealInterval = setInterval(() => {
      setCurrentDeal((prev) => (prev + 1) % hotDeals.length);
    }, 4000);
    
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      clearInterval(slideInterval);
      clearInterval(featureInterval);
      clearInterval(dealInterval);
      clearInterval(testimonialInterval);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div>
      <Header/>
    
<div className="font-sans text-gray-800">
      
      <div className="min-h-screen bg-gradient-to-r from-yellow-300 to-yellow-400">
        {/* Hero Section with Slider */}
        <div className="relative min-h-screen -mt-20 flex items-center justify-center overflow-hidden">
          {/* Image Slider Background */}
          <div className="absolute inset-0">
            {heroSlides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                  currentSlide === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
                  style={{
                    backgroundImage: `url('${slide.image}')`,
                    transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * -0.02}px) scale(1.02)`
                  }}
                >
                  {/* Enhanced Gradient Overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(135deg,
                                    hsl(20, 85%, 15%, 0.7) 0%, /* Increased opacity */
                                    hsl(20, 90%, 20%, 0.6) 30%, /* Increased opacity */
                                    hsl(20, 75%, 15%, 0.65) 60%, /* Increased opacity */
                                    hsl(20, 85%, 10%, 0.7) 100%)` /* Increased opacity */
                    }}
                  />
                  <div
                    className="absolute inset-0 opacity-40 transition-all duration-3000" /* Increased opacity from 25 to 40 */
                    style={{
                      background: `radial-gradient(circle at ${50 + mousePosition.x * 0.3}% ${50 + mousePosition.y * 0.3}%,
                                    hsl(45, 95%, 50%, 0.3) 0%, /* Increased opacity */
                                    hsl(45, 85%, 40%, 0.2) 40%, /* Increased opacity */
                                    transparent 70%)`
                    }}
                  />
              </div>
            </div>
            ))}
            {/* Floating Aircraft Elements */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute animate-float"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 15}s`,
                    animationDuration: `${20 + Math.random() * 15}s`
                  }}
                >
                  <Plane
                    className="w-4 h-4 md:w-6 md:h-6 text-yellow-300/30 rotate-45"
                    style={{
                      filter: 'drop-shadow(0 0 8px hsl(45, 85%, 55%, 0.3))'
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Slider Navigation */}
          <div className="absolute top-1/2 transform -translate-y-1/2 left-4 z-20 hidden md:block">
            <button
              onClick={prevSlide}
              className="w-12 h-12 md:w-14 md:h-14 bg-white/10 hover:bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </button>
          </div>
          <div className="absolute top-1/2 transform -translate-y-1/2 right-4 z-20 hidden md:block">
            <button
              onClick={nextSlide}
              className="w-12 h-12 md:w-14 md:h-14 bg-white/10 hover:bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </button>
          </div>

          {/* Slider Dots */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? 'bg-yellow-400 scale-125'
                    : 'bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>

          {/* Main Content with new layout */}
          <div className="relative z-10 w-full min-h-screen flex items-center">
            <div className="container mx-auto px-4 py-8 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              {/* Hero Header & Text - Left Side */}
              <div className={`text-center lg:text-left space-y-6 md:space-y-10 transition-all duration-1500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <div className="inline-flex items-center px-4 md:px-8 py-3 md:py-4 bg-white/10 rounded-full border border-white/20 backdrop-blur-lg shadow-2xl hover:shadow-yellow-400/25 transition-all duration-700 hover:scale-105">
                  <Plane className="w-5 h-5 md:w-7 md:h-7 mr-2 md:mr-4 text-yellow-200 animate-bounce" />
                  <span className="text-yellow-100 font-bold text-lg md:text-2xl tracking-wide">Flight Booking Services</span>
                  <Globe className="w-5 h-5 md:w-7 md:h-7 ml-2 md:ml-4 text-yellow-200 animate-spin" style={{ animationDuration: '8s' }} />
                </div>
                <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl xl:text-[10rem] font-black leading-[0.8] tracking-tighter">
                  <div className="relative inline-block mb-2 md:mb-6">
                    <span
                      className="bg-clip-text text-transparent drop-shadow-2xl"
                      style={{
                        background: 'linear-gradient(135deg, hsl(0, 0%, 100%) 0%, hsl(45, 95%, 75%) 30%, hsl(0, 0%, 100%) 60%, hsl(45, 90%, 80%) 100%)',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text'
                      }}
                    >
                      FLIGHT
                    </span>
                    <div
                      className="absolute -inset-3 md:-inset-6 blur-2xl md:blur-3xl -z-10 animate-pulse"
                      style={{
                        background: 'radial-gradient(ellipse, hsl(0, 0%, 100%, 0.3), transparent 70%)'
                      }}
                    />
                  </div>
                  <br />
                  <div className="relative inline-block">
                    <span
                      className="bg-clip-text text-transparent"
                      style={{
                        background: 'linear-gradient(135deg, hsl(45, 90%, 60%), hsl(45, 100%, 70%), hsl(45, 85%, 55%))',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        filter: 'drop-shadow(0 0 20px hsl(45, 85%, 55%, 0.5))'
                      }}
                    >
                      TICKETS
                    </span>
                    <Sparkles className="absolute -top-4 -right-4 md:-top-8 md:-right-8 w-8 h-8 md:w-12 md:h-12 text-yellow-400 animate-pulse" />
                  </div>
                </h1>
                <div className="space-y-2 md:space-y-4">
                  <p className="text-xl md:text-2xl lg:text-3xl text-white/95 max-w-4xl mx-auto lg:mx-0 font-medium leading-relaxed">
                    {heroSlides[currentSlide].title}
                  </p>
                  <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto lg:mx-0">
                    {heroSlides[currentSlide].subtitle}
                  </p>
                </div>
              </div>

              {/* Premium Flight Search Card - Right Side */}
              <div className={`w-full max-w-xl mx-auto lg:mx-0 transition-all duration-1500 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <Card className="bg-white/5 border-2 border-white/10 shadow-2xl rounded-2xl md:rounded-3xl overflow-hidden backdrop-blur-3xl">
                  <CardHeader className="bg-white/5 border-b border-white/10 p-4 md:p-6">
                    <div className="flex items-center space-x-3 md:space-x-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gradient-to-r from-yellow-500 to-yellow-400 flex items-center justify-center">
                        <Search className="w-5 h-5 md:w-6 md:h-6 text-white animate-pulse" />
                      </div>
                      <CardTitle className="text-xl md:text-2xl lg:text-3xl font-black text-white">Search & Book Flights</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8">
                    <div className="flex flex-wrap justify-center lg:justify-start gap-2 md:gap-4 mb-6 md:mb-8">
                      {[
                        { value: 'oneway' as const, label: 'One Way', icon: ArrowRight },
                        { value: 'roundtrip' as const, label: 'Round Trip', icon: ArrowLeftRight },
                        { value: 'multicity' as const, label: 'Multi City', icon: Navigation }
                      ].map(({ value, label, icon: Icon }) => (
                        <button
                          key={value}
                          onClick={() => setTripType(value)}
                          className={`flex items-center space-x-2 px-3 md:px-6 py-2 md:py-3 rounded-xl md:rounded-2xl font-semibold transition-all duration-300 text-sm md:text-base ${
                            tripType === value
                              ? 'bg-gradient-to-r from-yellow-500 to-yellow-400 text-white shadow-lg scale-105'
                              : 'bg-white/10 text-white/70 hover:bg-white/20 hover:scale-105 border border-white/20'
                          }`}
                        >
                          <Icon className="w-4 h-4 md:w-5 md:h-5" />
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div className="space-y-2 md:space-y-3">
                        <Label className="text-base md:text-lg font-semibold text-white/80 flex items-center">
                          <MapPin className="w-4 h-4 md:w-5 md:h-5 mr-2 text-yellow-400" />
                          From
                        </Label>
                        <Select>
                          <SelectTrigger className="h-12 md:h-14 text-base md:text-lg border-2 border-white/20 bg-white/5 text-white/80 hover:border-yellow-400 transition-colors rounded-xl md:rounded-2xl">
                            <SelectValue placeholder="Departure city" />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 text-white border-gray-700 max-h-[400px] overflow-y-auto">
                            {/* Pakistani Cities */}
                            <SelectItem value="karachi">Karachi (KHI)</SelectItem>
                            <SelectItem value="lahore">Lahore (LHE)</SelectItem>
                            <SelectItem value="islamabad">Islamabad (ISB)</SelectItem>
                            <SelectItem value="peshawar">Peshawar (PEW)</SelectItem>
                            <SelectItem value="quetta">Quetta (UET)</SelectItem>
                            <SelectItem value="multan">Multan (MUX)</SelectItem>
                            <SelectItem value="sialkot">Sialkot (SKT)</SelectItem>
                            <SelectItem value="faisalabad">Faisalabad (LYP)</SelectItem>
                            <SelectItem value="gwadar">Gwadar (GWD)</SelectItem>
                            <SelectItem value="sukkur">Sukkur (SKZ)</SelectItem>
                            <SelectItem value="turbat">Turbat (TUK)</SelectItem>
                            <SelectItem value="chitral">Chitral (CJL)</SelectItem>
                            <SelectItem value="gilgit">Gilgit (GIL)</SelectItem>
                            <SelectItem value="skardu">Skardu (KDU)</SelectItem>
                            <SelectItem value="moenjodaro">Moenjodaro (MJD)</SelectItem>
                            <SelectItem value="rawalakot">Rawalakot (RAZ)</SelectItem>
                            <SelectItem value="dadu">Dadu (DDU)</SelectItem>
                            <SelectItem value="panjgur">Panjgur (PJG)</SelectItem>
                            <SelectItem value="zhob">Zhob (PZH)</SelectItem>
                            <SelectItem value="dalbandin">Dalbandin (DBA)</SelectItem>
                            {/* Middle East */}
                            <SelectItem value="jeddah">Jeddah (JED)</SelectItem>
                            <SelectItem value="riyadh">Riyadh (RUH)</SelectItem>
                            <SelectItem value="madinah">Madinah (MED)</SelectItem>
                            <SelectItem value="dammam">Dammam (DMM)</SelectItem>
                            <SelectItem value="taif">Taif (TIF)</SelectItem>
                            <SelectItem value="abha">Abha (AHB)</SelectItem>
                            <SelectItem value="tabuk">Tabuk (TUU)</SelectItem>
                            <SelectItem value="dubai">Dubai (DXB)</SelectItem>
                            <SelectItem value="abu-dhabi">Abu Dhabi (AUH)</SelectItem>
                            <SelectItem value="sharjah">Sharjah (SHJ)</SelectItem>
                            <SelectItem value="doha">Doha (DOH)</SelectItem>
                            <SelectItem value="kuwait">Kuwait City (KWI)</SelectItem>
                            <SelectItem value="muscat">Muscat (MCT)</SelectItem>
                            <SelectItem value="manama">Manama (BAH)</SelectItem>
                            <SelectItem value="amman">Amman (AMM)</SelectItem>
                            <SelectItem value="beirut">Beirut (BEY)</SelectItem>
                            <SelectItem value="cairo">Cairo (CAI)</SelectItem>
                            <SelectItem value="istanbul">Istanbul (IST)</SelectItem>
                            <SelectItem value="ankara">Ankara (ESB)</SelectItem>
                            {/* Europe */}
                            <SelectItem value="london">London (LHR)</SelectItem>
                            <SelectItem value="manchester">Manchester (MAN)</SelectItem>
                            <SelectItem value="birmingham">Birmingham (BHX)</SelectItem>
                            <SelectItem value="paris">Paris (CDG)</SelectItem>
                            <SelectItem value="frankfurt">Frankfurt (FRA)</SelectItem>
                            <SelectItem value="amsterdam">Amsterdam (AMS)</SelectItem>
                            <SelectItem value="rome">Rome (FCO)</SelectItem>
                            <SelectItem value="milan">Milan (MXP)</SelectItem>
                            <SelectItem value="madrid">Madrid (MAD)</SelectItem>
                            <SelectItem value="barcelona">Barcelona (BCN)</SelectItem>
                            <SelectItem value="zurich">Zurich (ZRH)</SelectItem>
                            <SelectItem value="vienna">Vienna (VIE)</SelectItem>
                            <SelectItem value="stockholm">Stockholm (ARN)</SelectItem>
                            <SelectItem value="copenhagen">Copenhagen (CPH)</SelectItem>
                            <SelectItem value="oslo">Oslo (OSL)</SelectItem>
                            <SelectItem value="brussels">Brussels (BRU)</SelectItem>
                            <SelectItem value="dublin">Dublin (DUB)</SelectItem>
                            {/* North America */}
                            <SelectItem value="new-york">New York (JFK)</SelectItem>
                            <SelectItem value="los-angeles">Los Angeles (LAX)</SelectItem>
                            <SelectItem value="chicago">Chicago (ORD)</SelectItem>
                            <SelectItem value="houston">Houston (IAH)</SelectItem>
                            <SelectItem value="miami">Miami (MIA)</SelectItem>
                            <SelectItem value="toronto">Toronto (YYZ)</SelectItem>
                            <SelectItem value="vancouver">Vancouver (YVR)</SelectItem>
                            <SelectItem value="montreal">Montreal (YUL)</SelectItem>
                            {/* Asia-Pacific */}
                            <SelectItem value="sydney">Sydney (SYD)</SelectItem>
                            <SelectItem value="melbourne">Melbourne (MEL)</SelectItem>
                            <SelectItem value="auckland">Auckland (AKL)</SelectItem>
                            <SelectItem value="singapore">Singapore (SIN)</SelectItem>
                            <SelectItem value="kuala-lumpur">Kuala Lumpur (KUL)</SelectItem>
                            <SelectItem value="bangkok">Bangkok (BKK)</SelectItem>
                            <SelectItem value="jakarta">Jakarta (CGK)</SelectItem>
                            <SelectItem value="manila">Manila (MNL)</SelectItem>
                            <SelectItem value="hong-kong">Hong Kong (HKG)</SelectItem>
                            <SelectItem value="tokyo">Tokyo (NRT)</SelectItem>
                            <SelectItem value="seoul">Seoul (ICN)</SelectItem>
                            <SelectItem value="beijing">Beijing (PEK)</SelectItem>
                            <SelectItem value="shanghai">Shanghai (PVG)</SelectItem>
                            <SelectItem value="guangzhou">Guangzhou (CAN)</SelectItem>
                            {/* South Asia */}
                            <SelectItem value="mumbai">Mumbai (BOM)</SelectItem>
                            <SelectItem value="delhi">Delhi (DEL)</SelectItem>
                            <SelectItem value="bangalore">Bangalore (BLR)</SelectItem>
                            <SelectItem value="chennai">Chennai (MAA)</SelectItem>
                            <SelectItem value="kolkata">Kolkata (CCU)</SelectItem>
                            <SelectItem value="hyderabad">Hyderabad (HYD)</SelectItem>
                            <SelectItem value="colombo">Colombo (CMB)</SelectItem>
                            <SelectItem value="dhaka">Dhaka (DAC)</SelectItem>
                            <SelectItem value="kathmandu">Kathmandu (KTM)</SelectItem>
                            {/* Other */}
                            <SelectItem value="tehran">Tehran (IKA)</SelectItem>
                            <SelectItem value="baghdad">Baghdad (BGW)</SelectItem>
                            <SelectItem value="damascus">Damascus (DAM)</SelectItem>
                            <SelectItem value="johannesburg">Johannesburg (JNB)</SelectItem>
                            <SelectItem value="cape-town">Cape Town (CPT)</SelectItem>
                            <SelectItem value="nairobi">Nairobi (NBO)</SelectItem>
                            <SelectItem value="casablanca">Casablanca (CMN)</SelectItem>
                            <SelectItem value="lagos">Lagos (LOS)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2 md:space-y-3">
                        <Label className="text-base md:text-lg font-semibold text-white/80 flex items-center">
                          <Navigation className="w-4 h-4 md:w-5 md:h-5 mr-2 text-yellow-400" />
                          To
                        </Label>
                        <Select>
                          <SelectTrigger className="h-12 md:h-14 text-base md:text-lg border-2 border-white/20 bg-white/5 text-white/80 hover:border-yellow-400 transition-colors rounded-xl md:rounded-2xl">
                            <SelectValue placeholder="Destination" />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 text-white border-gray-700 max-h-[400px] overflow-y-auto">
                            {/* Pakistani Cities */}
                            <SelectItem value="karachi">Karachi (KHI)</SelectItem>
                            <SelectItem value="lahore">Lahore (LHE)</SelectItem>
                            <SelectItem value="islamabad">Islamabad (ISB)</SelectItem>
                            <SelectItem value="peshawar">Peshawar (PEW)</SelectItem>
                            <SelectItem value="quetta">Quetta (UET)</SelectItem>
                            <SelectItem value="multan">Multan (MUX)</SelectItem>
                            <SelectItem value="sialkot">Sialkot (SKT)</SelectItem>
                            <SelectItem value="faisalabad">Faisalabad (LYP)</SelectItem>
                            <SelectItem value="gwadar">Gwadar (GWD)</SelectItem>
                            <SelectItem value="sukkur">Sukkur (SKZ)</SelectItem>
                            <SelectItem value="turbat">Turbat (TUK)</SelectItem>
                            <SelectItem value="chitral">Chitral (CJL)</SelectItem>
                            <SelectItem value="gilgit">Gilgit (GIL)</SelectItem>
                            <SelectItem value="skardu">Skardu (KDU)</SelectItem>
                            <SelectItem value="moenjodaro">Moenjodaro (MJD)</SelectItem>
                            <SelectItem value="rawalakot">Rawalakot (RAZ)</SelectItem>
                            <SelectItem value="dadu">Dadu (DDU)</SelectItem>
                            <SelectItem value="panjgur">Panjgur (PJG)</SelectItem>
                            <SelectItem value="zhob">Zhob (PZH)</SelectItem>
                            <SelectItem value="dalbandin">Dalbandin (DBA)</SelectItem>
                            {/* Middle East */}
                            <SelectItem value="jeddah">Jeddah (JED)</SelectItem>
                            <SelectItem value="riyadh">Riyadh (RUH)</SelectItem>
                            <SelectItem value="madinah">Madinah (MED)</SelectItem>
                            <SelectItem value="dammam">Dammam (DMM)</SelectItem>
                            <SelectItem value="taif">Taif (TIF)</SelectItem>
                            <SelectItem value="abha">Abha (AHB)</SelectItem>
                            <SelectItem value="tabuk">Tabuk (TUU)</SelectItem>
                            <SelectItem value="dubai">Dubai (DXB)</SelectItem>
                            <SelectItem value="abu-dhabi">Abu Dhabi (AUH)</SelectItem>
                            <SelectItem value="sharjah">Sharjah (SHJ)</SelectItem>
                            <SelectItem value="doha">Doha (DOH)</SelectItem>
                            <SelectItem value="kuwait">Kuwait City (KWI)</SelectItem>
                            <SelectItem value="muscat">Muscat (MCT)</SelectItem>
                            <SelectItem value="manama">Manama (BAH)</SelectItem>
                            <SelectItem value="amman">Amman (AMM)</SelectItem>
                            <SelectItem value="beirut">Beirut (BEY)</SelectItem>
                            <SelectItem value="cairo">Cairo (CAI)</SelectItem>
                            <SelectItem value="istanbul">Istanbul (IST)</SelectItem>
                            <SelectItem value="ankara">Ankara (ESB)</SelectItem>
                            {/* Europe */}
                            <SelectItem value="london">London (LHR)</SelectItem>
                            <SelectItem value="manchester">Manchester (MAN)</SelectItem>
                            <SelectItem value="birmingham">Birmingham (BHX)</SelectItem>
                            <SelectItem value="paris">Paris (CDG)</SelectItem>
                            <SelectItem value="frankfurt">Frankfurt (FRA)</SelectItem>
                            <SelectItem value="amsterdam">Amsterdam (AMS)</SelectItem>
                            <SelectItem value="rome">Rome (FCO)</SelectItem>
                            <SelectItem value="milan">Milan (MXP)</SelectItem>
                            <SelectItem value="madrid">Madrid (MAD)</SelectItem>
                            <SelectItem value="barcelona">Barcelona (BCN)</SelectItem>
                            <SelectItem value="zurich">Zurich (ZRH)</SelectItem>
                            <SelectItem value="vienna">Vienna (VIE)</SelectItem>
                            <SelectItem value="stockholm">Stockholm (ARN)</SelectItem>
                            <SelectItem value="copenhagen">Copenhagen (CPH)</SelectItem>
                            <SelectItem value="oslo">Oslo (OSL)</SelectItem>
                            <SelectItem value="brussels">Brussels (BRU)</SelectItem>
                            <SelectItem value="dublin">Dublin (DUB)</SelectItem>
                            {/* North America */}
                            <SelectItem value="new-york">New York (JFK)</SelectItem>
                            <SelectItem value="los-angeles">Los Angeles (LAX)</SelectItem>
                            <SelectItem value="chicago">Chicago (ORD)</SelectItem>
                            <SelectItem value="houston">Houston (IAH)</SelectItem>
                            <SelectItem value="miami">Miami (MIA)</SelectItem>
                            <SelectItem value="toronto">Toronto (YYZ)</SelectItem>
                            <SelectItem value="vancouver">Vancouver (YVR)</SelectItem>
                            <SelectItem value="montreal">Montreal (YUL)</SelectItem>
                            {/* Asia-Pacific */}
                            <SelectItem value="sydney">Sydney (SYD)</SelectItem>
                            <SelectItem value="melbourne">Melbourne (MEL)</SelectItem>
                            <SelectItem value="auckland">Auckland (AKL)</SelectItem>
                            <SelectItem value="singapore">Singapore (SIN)</SelectItem>
                            <SelectItem value="kuala-lumpur">Kuala Lumpur (KUL)</SelectItem>
                            <SelectItem value="bangkok">Bangkok (BKK)</SelectItem>
                            <SelectItem value="jakarta">Jakarta (CGK)</SelectItem>
                            <SelectItem value="manila">Manila (MNL)</SelectItem>
                            <SelectItem value="hong-kong">Hong Kong (HKG)</SelectItem>
                            <SelectItem value="tokyo">Tokyo (NRT)</SelectItem>
                            <SelectItem value="seoul">Seoul (ICN)</SelectItem>
                            <SelectItem value="beijing">Beijing (PEK)</SelectItem>
                            <SelectItem value="shanghai">Shanghai (PVG)</SelectItem>
                            <SelectItem value="guangzhou">Guangzhou (CAN)</SelectItem>
                            {/* South Asia */}
                            <SelectItem value="mumbai">Mumbai (BOM)</SelectItem>
                            <SelectItem value="delhi">Delhi (DEL)</SelectItem>
                            <SelectItem value="bangalore">Bangalore (BLR)</SelectItem>
                            <SelectItem value="chennai">Chennai (MAA)</SelectItem>
                            <SelectItem value="kolkata">Kolkata (CCU)</SelectItem>
                            <SelectItem value="hyderabad">Hyderabad (HYD)</SelectItem>
                            <SelectItem value="colombo">Colombo (CMB)</SelectItem>
                            <SelectItem value="dhaka">Dhaka (DAC)</SelectItem>
                            <SelectItem value="kathmandu">Kathmandu (KTM)</SelectItem>
                            {/* Other */}
                            <SelectItem value="tehran">Tehran (IKA)</SelectItem>
                            <SelectItem value="baghdad">Baghdad (BGW)</SelectItem>
                            <SelectItem value="damascus">Damascus (DAM)</SelectItem>
                            <SelectItem value="johannesburg">Johannesburg (JNB)</SelectItem>
                            <SelectItem value="cape-town">Cape Town (CPT)</SelectItem>
                            <SelectItem value="nairobi">Nairobi (NBO)</SelectItem>
                            <SelectItem value="casablanca">Casablanca (CMN)</SelectItem>
                            <SelectItem value="lagos">Lagos (LOS)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2 md:space-y-3">
                        <Label className="text-base md:text-lg font-semibold text-white/80 flex items-center">
                          <Calendar className="w-4 h-4 md:w-5 md:h-5 mr-2 text-yellow-400" />
                          Departure
                        </Label>
                        <Input
                          type="date"
                          className="h-12 md:h-14 text-base md:text-lg border-2 border-white/20 bg-white/5 text-white/80 hover:border-yellow-400 transition-colors rounded-xl md:rounded-2xl"
                        />
                      </div>
                      <div className="space-y-2 md:space-y-3 relative">
                        <Label className="text-base md:text-lg font-semibold text-white/80 flex items-center">
                          <Users className="w-4 h-4 md:w-5 md:h-5 mr-2 text-yellow-400" />
                          Passengers
                        </Label>
                        <button
                          onClick={() => setShowPassengers(!showPassengers)}
                          className="w-full h-12 md:h-14 px-4 text-base md:text-lg border-2 border-white/20 bg-white/5 text-white/80 hover:border-yellow-400 transition-colors rounded-xl md:rounded-2xl text-left flex items-center justify-between"
                        >
                          <span>{getPassengerLabel(getTotalPassengers())}</span>
                          <Users className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                        </button>
                        {showPassengers && (
                          <div className="absolute top-full mt-2 left-0 right-0 bg-gray-900 border-2 border-gray-700 rounded-xl md:rounded-2xl shadow-xl z-50 p-4 md:p-6 space-y-3 md:space-y-4">
                            {[
                              { key: 'adults' as const, label: 'Adults', sublabel: '12+ years', icon: User },
                              { key: 'children' as const, label: 'Children', sublabel: '2-11 years', icon: Heart },
                              { key: 'infants' as const, label: 'Infants', sublabel: '0-2 years', icon: Baby }
                            ].map(({ key, label, sublabel, icon: Icon }) => (
                              <div key={key} className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <Icon className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
                                  <div>
                                    <div className="font-semibold text-sm md:text-base text-white">{label}</div>
                                    <div className="text-xs md:text-sm text-gray-500">{sublabel}</div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2 md:space-x-3">
                                  <button
                                    onClick={() => updatePassengers(key, 'subtract')}
                                    className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gray-700 hover:bg-gray-600 text-white flex items-center justify-center transition-colors"
                                    disabled={key === 'adults' && passengers[key] <= 1}
                                  >
                                    <MinusCircle className="w-3 h-3 md:w-4 md:h-4" />
                                  </button>
                                  <span className="w-6 md:w-8 text-center font-semibold text-sm md:text-base text-white">{passengers[key]}</span>
                                  <button
                                    onClick={() => updatePassengers(key, 'add')}
                                    className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-yellow-500 hover:bg-yellow-600 text-white flex items-center justify-center transition-colors"
                                  >
                                    <PlusCircle className="w-3 h-3 md:w-4 md:h-4" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    {tripType !== 'oneway' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div className="space-y-2 md:space-y-3">
                          <Label className="text-base md:text-lg font-semibold text-white/80 flex items-center">
                            <Calendar className="w-4 h-4 md:w-5 md:h-5 mr-2 text-yellow-400" />
                            Return Date
                          </Label>
                          <Input
                            type="date"
                            className="h-12 md:h-14 text-base md:text-lg border-2 border-white/20 bg-white/5 text-white/80 hover:border-yellow-400 transition-colors rounded-xl md:rounded-2xl"
                          />
                        </div>
                        <div className="space-y-2 md:space-y-3">
                          <Label className="text-base md:text-lg font-semibold text-white/80 flex items-center">
                            <Star className="w-4 h-4 md:w-5 md:h-5 mr-2 text-yellow-400" />
                            Travel Class
                          </Label>
                          <Select>
                            <SelectTrigger className="h-12 md:h-14 text-base md:text-lg border-2 border-white/20 bg-white/5 text-white/80 hover:border-yellow-400 transition-colors rounded-xl md:rounded-2xl">
                              <SelectValue placeholder="Select class" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 text-white border-gray-700">
                              <SelectItem value="economy">💺 Economy</SelectItem>
                              <SelectItem value="business">🥂 Business</SelectItem>
                              <SelectItem value="first">👑 First Class</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}
                    <Button className="w-full h-14 md:h-16 text-lg md:text-xl font-bold rounded-xl md:rounded-2xl bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white shadow-lg transition-all duration-300 transform hover:scale-105">
                      <Zap className="w-5 h-5 md:w-6 md:h-6 mr-3" />
                      Find Flights
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* --- */}

        {/* Services Section */}
        <div className="py-16 md:py-24 bg-yellow-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
              Our <span className="text-gray-900">Services</span>
            </h2>
            <p className="max-w-2xl mx-auto text-yellow-100/90 mb-12 md:mb-16">
              From the moment you book until you arrive, we've got you covered with a suite of premium services.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card key={index} className="flex flex-col items-center p-6 bg-white/10 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-white/20 backdrop-blur-md">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 text-white ${service.bgColor}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <CardTitle className="text-xl font-bold mb-2">{service.title}</CardTitle>
                    <p className="text-sm text-yellow-100/80">{service.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        {/* --- */}

        {/* Trust & Features Section */}
        <div className="py-16 md:py-24 bg-yellow-600 text-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-12 md:mb-16 tracking-tight">
              Why Book with <span className="text-gray-900">AL IMDAD TRAVELS</span>?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className={`flex flex-col items-center text-center p-6 bg-white/10 rounded-3xl shadow-xl border-2 transition-all duration-500 ease-in-out transform backdrop-blur-md ${activeFeature === index ? 'border-gray-900 scale-105' : 'border-white/20'}`}>
                    <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-full mb-4 md:mb-6" style={{ background: `linear-gradient(135deg, ${feature.color}, ${feature.color}A0)` }}>
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-yellow-100/90 text-sm md:text-base">{feature.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* --- */}

        {/* Hot Deals Section */}
        <div className="py-16 md:py-24 bg-gray-800 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 md:mb-16">
              <Badge className="bg-yellow-500 text-gray-900 text-base md:text-lg font-bold px-4 md:px-6 py-2 md:py-3 rounded-full mb-4">
                <Zap className="w-4 h-4 md:w-5 md:h-5 mr-2 animate-pulse" />
                HOT DEALS
              </Badge>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                Amazing Offers for You
              </h2>
              <p className="mt-4 text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
                Don't miss out on these exclusive deals for a limited time.
              </p>
            </div>
            <div className="relative overflow-hidden w-full max-w-3xl mx-auto">
              <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentDeal * 100}%)` }}>
                {hotDeals.map((deal, index) => (
                  <Card key={index} className="w-full flex-shrink-0 bg-white/5 text-white rounded-3xl shadow-2xl overflow-hidden md:flex md:items-center border border-white/10 backdrop-blur-md">
                    <div className="p-6 md:p-8 flex-grow">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <Plane className="w-6 h-6 text-yellow-400 rotate-45" />
                          <h3 className="text-xl md:text-2xl font-bold">{deal.from} to {deal.to}</h3>
                        </div>
                        <Badge className="bg-yellow-500 text-gray-900 font-bold">{deal.badge}</Badge>
                      </div>
                      <p className="text-4xl md:text-5xl font-extrabold text-yellow-400 my-2">{deal.price}</p>
                      <p className="text-gray-400 text-sm md:text-base">Save up to <span className="font-semibold text-green-400">{deal.save}</span></p>
                      <p className="text-gray-400 text-sm md:text-base mt-2">Duration: {deal.duration}</p>
                    </div>
                    <div className="bg-yellow-500/10 p-4 md:p-8 flex-shrink-0 md:w-1/3">
                      <p className="text-yellow-300 font-semibold mb-2">Book Now!</p>
                      <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold transition-colors">
                        Book this deal
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
              <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
                <Button onClick={() => setCurrentDeal((prev) => (prev - 1 + hotDeals.length) % hotDeals.length)} className="w-10 h-10 rounded-full bg-gray-800/50 hover:bg-gray-700/70 backdrop-blur-sm transition-colors">
                  <ChevronLeft className="text-white" />
                </Button>
              </div>
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
                <Button onClick={() => setCurrentDeal((prev) => (prev + 1) % hotDeals.length)} className="w-10 h-10 rounded-full bg-gray-800/50 hover:bg-gray-700/70 backdrop-blur-sm transition-colors">
                  <ChevronRight className="text-white" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* --- */}

        {/* Testimonials Section */}
        <div className="py-16 md:py-24 bg-yellow-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
              What Our <span className="text-gray-900">Customers Say</span>
            </h2>
            <p className="max-w-2xl mx-auto text-yellow-100/90 mb-12 md:mb-16">
              Trusted by thousands of travelers, our service is backed by glowing reviews.
            </p>
            <div className="relative w-full max-w-4xl mx-auto overflow-hidden">
              <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}>
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="flex-shrink-0 w-full p-6 md:p-8 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-lg md:text-xl italic text-white/90 mb-6">"{testimonial.quote}"</p>
                    <div className="flex items-center justify-center">
                      <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4 border-2 border-yellow-400" />
                      <div>
                        <h4 className="font-bold text-lg">{testimonial.name}</h4>
                        <p className="text-sm text-yellow-100/80">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
                <Button onClick={prevTestimonial} className="w-10 h-10 rounded-full bg-gray-800/50 hover:bg-gray-700/70 backdrop-blur-sm transition-colors">
                  <ChevronLeft className="text-white" />
                </Button>
              </div>
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
                <Button onClick={nextTestimonial} className="w-10 h-10 rounded-full bg-gray-800/50 hover:bg-gray-700/70 backdrop-blur-sm transition-colors">
                  <ChevronRight className="text-white" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* --- */}

        {/* Airlines Section */}
                <div className="py-16 md:py-24 bg-gray-950 text-gray-200">
          <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-5xl font-extrabold mb-12 md:mb-16">
                   Our Airline <span className="text-yellow-400">Partners</span>
                </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
              {airlines.map((airline, index) => {
                const Icon = airline.icon;
                return (
                  <Card
                    key={index}
                    className="flex flex-col items-center justify-center p-4 md:p-6 bg-white/5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-white/20 backdrop-blur-md group"
                  >
                    <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mb-4 rounded-full bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 shadow-xl hover:shadow-2xl hover:shadow-yellow-400/50 transition-all duration-300 transform hover:scale-110 border-2 border-yellow-300/30">
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-white drop-shadow-lg filter brightness-110" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-100">{airline.name}</h3>
                    <p className="text-sm text-yellow-200/90 mt-1">{airline.routes}</p>
                    <div className="flex items-center mt-2">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-300 ml-1">{airline.rating}</span>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="py-16 md:py-24 bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fbbf24' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="mb-12 md:mb-16">
              <div className="inline-flex items-center px-6 py-3 bg-yellow-500/20 rounded-full border border-yellow-400/30 backdrop-blur-sm mb-6">
                <MessageCircle className="w-6 h-6 mr-3 text-yellow-400" />
                <span className="text-yellow-400 font-semibold text-lg">Contact Information</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
                Get in <span className="text-yellow-400 drop-shadow-lg">Touch</span>
              </h2>
              <p className="max-w-3xl mx-auto text-gray-300 text-lg md:text-xl font-medium leading-relaxed">
                Have questions or need assistance? Our dedicated team is here to help you plan your perfect journey.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {/* Office Address */}
              <div className="group bg-gray-800/95 backdrop-blur-sm p-8 rounded-3xl shadow-2xl transform transition-all duration-500 hover:-translate-y-3 hover:shadow-3xl border border-yellow-500/30">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-white">Our Office</h3>
                <div className="space-y-2 text-gray-300">
                  <p className="font-semibold text-sm">AL IMDAD Travels (Private) Limited</p>
                  <p className="text-sm leading-relaxed">
                    Office No # G-1, FL-4/10,<br />
                    Main Rashid Minhas Road,<br />
                    Gulshan-e-Iqbal Block 5,<br />
                    NIPA Chowrangi, Karachi.
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="group bg-gray-800/95 backdrop-blur-sm p-8 rounded-3xl shadow-2xl transform transition-all duration-500 hover:-translate-y-3 hover:shadow-3xl border border-yellow-500/30">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-white">Email Us</h3>
                <a href="mailto:info@aitravelspk.com" className="text-yellow-400 hover:text-yellow-300 font-semibold text-lg transition-colors duration-300">
                  info@aitravelspk.com
                </a>
              </div>

              {/* Phone */}
              <div className="group bg-gray-800/95 backdrop-blur-sm p-8 rounded-3xl shadow-2xl transform transition-all duration-500 hover:-translate-y-3 hover:shadow-3xl border border-yellow-500/30">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-white">Call Us</h3>
                <a href="tel:+923330221141" className="text-yellow-400 hover:text-yellow-300 font-bold text-xl transition-colors duration-300">
                  +92 333 0221141
                </a>
              </div>

              {/* Business Hours */}
              <div className="group bg-gray-800/95 backdrop-blur-sm p-8 rounded-3xl shadow-2xl transform transition-all duration-500 hover:-translate-y-3 hover:shadow-3xl border border-yellow-500/30">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-white">Business Hours</h3>
                <div className="space-y-2">
                  <p className="text-yellow-400 font-semibold text-lg">Mon - Sat</p>
                  <p className="text-gray-300 font-medium">9:00 AM - 6:00 PM</p>
                  <p className="text-gray-500 text-sm">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Additional Contact CTA */}
            <div className="mt-12 md:mt-16">
              <div className="bg-yellow-500/20 backdrop-blur-sm rounded-3xl p-8 border border-yellow-400/30">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Ready to Start Your Journey?
                </h3>
                <p className="text-gray-300 text-lg mb-6 max-w-2xl mx-auto">
                  Contact us today and let our travel experts help you plan the perfect trip with personalized service and competitive rates.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-yellow-500 text-white hover:bg-yellow-600 font-bold text-lg px-8 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg">
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now
                  </Button>
                  <Button className="bg-gray-800 text-yellow-400 hover:bg-gray-700 font-bold text-lg px-8 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg border border-yellow-400">
                    <Mail className="w-5 h-5 mr-2" />
                    Send Email
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>     
    </div>
    <Footer/>
  </div>
  );
}