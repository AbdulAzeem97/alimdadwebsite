import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  MapPin, Clock, Users, Star, CheckCircle, Camera, Plane, Calendar,
  Mountain, Building, Globe, Heart, Award, Shield, Sparkles, Navigation,
  Car, Utensils, Wifi, Coffee, Sun, ArrowRight, Phone, Mail, FileText,
  CreditCard, Clock3, AlertCircle, CheckSquare, Zap, Target, BookOpen,
  Briefcase, GraduationCap, Home, Search, Download, Upload, Info, Flag,
  Play, ChevronLeft, ChevronRight, MessageSquare, TrendingUp, Users2,
  ThumbsUp, Headphones, ShieldCheck, Clock4, DollarSign, MapPinIcon,
  PlaneTakeoff, CalendarCheck, UserCheck, FileCheck, Send
} from "lucide-react";
import { 
  UsFlag, UkFlag, CaFlag, AuFlag, DeFlag, FrFlag, ItFlag, ThFlag, MyFlag, 
  SgFlag, SaFlag, AtFlag, ArFlag, AzFlag, BeFlag, JpFlag, CnFlag, TrFlag, AeFlag
} from "./flags";

// Background images for slider
const heroImages = [
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2835&q=80',
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=2835&q=80',
  'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2835&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2835&q=80',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2835&q=80'
];

// Data Definitions
const visaCategories = [
  { id: 'all', name: 'All Countries', icon: Globe },
  { id: 'popular', name: 'Most Popular', icon: Star },
  { id: 'business', name: 'Business Visa', icon: Briefcase },
  { id: 'tourist', name: 'Tourist Visa', icon: Camera },
  { id: 'student', name: 'Student Visa', icon: GraduationCap },
  { id: 'work', name: 'Work Visa', icon: Building }
];

const countries = [
  { name: "United States", flag: UsFlag, continent: "North America", processingTime: "15-20 Days", price: "PKR 25,000", category: ["business", "tourist", "student"], difficulty: "Medium", requirements: ["Valid Passport", "DS-160 Form", "Interview", "Financial Documents"], successRate: "85%", popular: true },
  { name: "United Kingdom", flag: UkFlag, continent: "Europe", processingTime: "10-15 Days", price: "PKR 22,000", category: ["business", "tourist", "student"], difficulty: "Medium", requirements: ["Valid Passport", "Application Form", "Financial Proof", "Travel Itinerary"], successRate: "88%", popular: true },
  { name: "Canada", flag: CaFlag, continent: "North America", processingTime: "12-18 Days", price: "PKR 20,000", category: ["business", "tourist", "student", "work"], difficulty: "Easy", requirements: ["Valid Passport", "Online Application", "Biometrics", "Financial Proof"], successRate: "90%", popular: true },
  { name: "Australia", flag: AuFlag, continent: "Oceania", processingTime: "10-15 Days", price: "PKR 18,000", category: ["business", "tourist", "student", "work"], difficulty: "Easy", requirements: ["Valid Passport", "Online Application", "Health Insurance", "Financial Proof"], successRate: "92%", popular: true },
  { name: "Germany", flag: DeFlag, continent: "Europe", processingTime: "8-12 Days", price: "PKR 15,000", category: ["business", "tourist", "student"], difficulty: "Easy", requirements: ["Valid Passport", "Application Form", "Travel Insurance", "Hotel Booking"], successRate: "89%", popular: true },
  { name: "France", flag: FrFlag, continent: "Europe", processingTime: "8-12 Days", price: "PKR 15,000", category: ["business", "tourist", "student"], difficulty: "Easy", requirements: ["Valid Passport", "Application Form", "Travel Insurance", "Accommodation Proof"], successRate: "87%", popular: false },
  { name: "Japan", flag: JpFlag, continent: "Asia", processingTime: "5-7 Days", price: "PKR 12,000", category: ["business", "tourist"], difficulty: "Easy", requirements: ["Valid Passport", "Application Form", "Financial Proof", "Travel Itinerary"], successRate: "95%", popular: true },
  { name: "China", flag: CnFlag, continent: "Asia", processingTime: "3-5 Days", price: "PKR 8,000", category: ["business", "tourist"], difficulty: "Easy", requirements: ["Valid Passport", "Application Form", "Photo", "Travel Plan"], successRate: "96%", popular: true },
  { name: "Singapore", flag: SgFlag, continent: "Asia", processingTime: "2-3 Days", price: "PKR 5,000", category: ["business", "tourist"], difficulty: "Easy", requirements: ["Valid Passport", "Application Form", "Financial Proof", "Return Ticket"], successRate: "98%", popular: true },
  { name: "Malaysia", flag: MyFlag, continent: "Asia", processingTime: "1-2 Days", price: "PKR 3,000", category: ["business", "tourist"], difficulty: "Easy", requirements: ["Valid Passport", "Application Form", "Photo", "Financial Proof"], successRate: "99%", popular: true },
  { name: "Thailand", flag: ThFlag, continent: "Asia", processingTime: "2-3 Days", price: "PKR 4,000", category: ["business", "tourist"], difficulty: "Easy", requirements: ["Valid Passport", "Application Form", "Photo", "Financial Proof"], successRate: "97%", popular: true },
  { name: "Turkey", flag: TrFlag, continent: "Europe/Asia", processingTime: "3-5 Days", price: "PKR 6,000", category: ["business", "tourist"], difficulty: "Easy", requirements: ["Valid Passport", "Online Application", "Photo", "Hotel Booking"], successRate: "94%", popular: true },
  { name: "UAE", flag: AeFlag, continent: "Asia", processingTime: "2-3 Days", price: "PKR 7,000", category: ["business", "tourist"], difficulty: "Easy", requirements: ["Valid Passport", "Application Form", "Photo", "Financial Proof"], successRate: "96%", popular: true }
];

const visaServices = [
  { 
    title: "Visa Consultation", 
    description: "Expert guidance on visa requirements and procedures", 
    icon: BookOpen, 
    color: "from-yellow-500 to-amber-600", 
    features: ["Country-specific advice", "Document checklist", "Process timeline", "Success tips"],
    price: "Free",
    duration: "30 mins"
  },
  { 
    title: "Document Preparation", 
    description: "Professional assistance with visa documentation", 
    icon: FileText, 
    color: "from-amber-500 to-yellow-600", 
    features: ["Form filling", "Document review", "Translation services", "Notarization"],
    price: "From PKR 2,000",
    duration: "2-3 days"
  },
  { 
    title: "Application Submission", 
    description: "We handle your visa application submission", 
    icon: Upload, 
    color: "from-gray-800 to-gray-600", 
    features: ["Embassy submission", "Tracking service", "Status updates", "Collection service"],
    price: "From PKR 3,000",
    duration: "Same day"
  },
  { 
    title: "Express Processing", 
    description: "Fast-track your visa application process", 
    icon: Zap, 
    color: "from-orange-500 to-orange-600", 
    features: ["Priority processing", "Dedicated support", "Rush service", "24/7 assistance"],
    price: "From PKR 5,000",
    duration: "Express"
  }
];

const processSteps = [
  { step: 1, title: "Consultation", description: "Free consultation to understand your visa requirements", icon: Search, color: "from-yellow-500 to-amber-600" },
  { step: 2, title: "Documentation", description: "Gather and prepare all required documents", icon: FileText, color: "from-amber-500 to-yellow-600" },
  { step: 3, title: "Application", description: "Submit your application to the respective embassy", icon: Upload, color: "from-gray-800 to-gray-600" },
  { step: 4, title: "Processing", description: "Track your application and provide regular updates", icon: Clock3, color: "from-orange-500 to-orange-600" },
  { step: 5, title: "Collection", description: "Collect your visa and prepare for travel", icon: Download, color: "from-yellow-500 to-yellow-600" }
];

const testimonials = [
  {
    name: "Ahmad Hassan",
    country: "Canada Visa",
    rating: 5,
    comment: "Excellent service! Got my Canada visa approved in just 12 days. The team was very professional and helpful throughout the process.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
  },
  {
    name: "Fatima Khan",
    country: "UK Visa",
    rating: 5,
    comment: "AL IMDAD TRAVELS made my UK visa process so smooth. They handled everything professionally and I got approved on first try!",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150"
  },
  {
    name: "Muhammad Ali",
    country: "USA Visa",
    rating: 5,
    comment: "Amazing experience with AL IMDAD TRAVELS. They prepared all my documents perfectly and guided me through the interview process.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
  }
];

const quickStats = [
  { number: "20+", label: "Years Experience", icon: Award },
  { number: "99%", label: "Success Rate", icon: TrendingUp },
  { number: "5000+", label: "Happy Clients", icon: Users2 },
  { number: "30+", label: "Countries", icon: Globe }
];

// Custom Components
const Button = ({ children, className = '', onClick = () => {}, variant = 'primary', ...props }) => {
  const baseClasses = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105";
  const variants = {
    primary: "bg-yellow-500 hover:bg-yellow-400 text-white shadow-lg hover:shadow-xl",
    secondary: "bg-white hover:bg-gray-50 text-gray-900 shadow-lg hover:shadow-xl",
    outline: "border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-white",
    glass: "bg-white/10 backdrop-blur-lg border border-white/20 text-white hover:bg-white/20"
  };
  
  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

const Card = ({ children, className = '', glassmorphism = false }) => {
  const glassClasses = glassmorphism 
    ? "bg-white/10 backdrop-blur-lg border border-white/20" 
    : "bg-white";
  
  return (
    <div className={`rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl ${glassClasses} ${className}`}>
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '' }) => (
  <div className={`px-6 py-4 ${className}`}>
    {children}
  </div>
);

const CardContent = ({ children, className = '' }) => (
  <div className={`px-6 pb-6 ${className}`}>
    {children}
  </div>
);

const CardTitle = ({ children, className = '' }) => (
  <h3 className={`font-bold ${className}`}>
    {children}
  </h3>
);

const Badge = ({ children, className = '' }) => (
  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${className}`}>
    {children}
  </span>
);




const EnhancedVisaServices = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    // Image slider
    const imageInterval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 5000);

    // Testimonial slider
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 4000);

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(imageInterval);
      clearInterval(testimonialInterval);
    };
  }, []);

  const filteredCountries = countries.filter(country => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'popular') return country.popular;
    return country.category.includes(selectedCategory);
  });

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50 relative overflow-hidden">
      <Header />
      
      {/* Enhanced Hero Section with Golden Theme */}
      <section className="relative min-h-screen flex bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 items-center justify-center overflow-hidden">
        {/* Background Image Slider */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url('${image}')`,
                transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * -0.02}px) scale(1.05)`
              }}
            />
          ))}
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/90 via-yellow-800/85 to-yellow-900/90" />
          
          {/* Animated Gradient */}
          <div 
            className="absolute inset-0 opacity-30 transition-all duration-4000"
            style={{
              background: `radial-gradient(circle at ${60 + mousePosition.x * 0.3}% ${40 + mousePosition.y * 0.3}%, 
                          hsla(45, 95%, 55%, 0.4) 0%,
                          hsla(45, 85%, 45%, 0.2) 30%,
                          transparent 60%)`
            }}
          />
        </div>

        {/* Navigation Controls */}
        <button 
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300"
        >
          <ChevronRight size={24} />
        </button>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
            
            {/* Left Side - Main Content */}
            <div className={`text-white space-y-8 transition-all duration-2000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              
              <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-lg rounded-full border border-white/20">
                <Shield className="w-6 h-6 mr-3 text-yellow-300" />
                <span className="text-white font-bold text-lg">Professional Visa Services</span>
                <FileText className="w-6 h-6 ml-3 text-yellow-300" />
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-black leading-tight">
                  <div className="relative inline-block mb-2">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-yellow-200 to-white drop-shadow-2xl">
                      VISA
                    </span>
                  </div>
                  <br/>
                  <div className="relative inline-block mb-2">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-300">
                      ASSISTANCE
                    </span>
                    <Sparkles className="absolute -top-4 -right-8 w-12 h-12 text-yellow-400 animate-pulse" />
                  </div>
                  <br/>
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-yellow-200 to-white">
                    SERVICES
                  </span>
                </h1>

                <div className="space-y-3 max-w-2xl">
                  <p className="text-xl md:text-2xl text-white/95 font-medium leading-relaxed">
                    Get your visa approved with{' '}
                    <span className="font-bold text-yellow-300">99% success rate</span>{' '}
                    for 30+ countries
                  </p>
                  <p className="text-lg text-white/80">
                    Expert guidance and hassle-free processing by{' '}
                    <span className="font-bold text-yellow-300">AL IMDAD TRAVELS</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" className="px-8 py-4 text-lg">
                  <CalendarCheck className="w-6 h-6 mr-2" />
                  Get Free Consultation
                </Button>
                <Button variant="glass" className="px-8 py-4 text-lg">
                  <Play className="w-6 h-6 mr-2" />
                  Watch Process Video
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
                {quickStats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="text-center">
                      <Icon className="w-8 h-8 text-yellow-300 mx-auto mb-2" />
                      <div className="text-2xl md:text-3xl font-black text-white">{stat.number}</div>
                      <div className="text-white/70 text-sm font-medium">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side - Interactive Features Box */}
            <div className={`space-y-6 transition-all duration-2000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
              
              {/* Main Feature Card */}
              <Card glassmorphism className="p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-yellow-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Quick Visa Check</h3>
                  <p className="text-white/70">Check your visa requirements instantly</p>
                </div>
                
                <div className="space-y-4">
                  <select className="w-full p-3 bg-white/90 backdrop-blur-lg border border-white/30 rounded-lg text-gray-800 font-medium shadow-lg">
                    <option value="" className="text-gray-600">Select Destination Country</option>
                    <option value="usa" className="text-gray-800">United States</option>
                    <option value="uk" className="text-gray-800">United Kingdom</option>
                    <option value="canada" className="text-gray-800">Canada</option>
                    <option value="australia" className="text-gray-800">Australia</option>
                  </select>
                  
                  <select className="w-full p-3 bg-white/90 backdrop-blur-lg border border-white/30 rounded-lg text-gray-800 font-medium shadow-lg">
                    <option value="" className="text-gray-600">Select Visa Type</option>
                    <option value="tourist" className="text-gray-800">Tourist Visa</option>
                    <option value="business" className="text-gray-800">Business Visa</option>
                    <option value="student" className="text-gray-800">Student Visa</option>
                    <option value="work" className="text-gray-800">Work Visa</option>
                  </select>
                  
                  <Button variant="primary" className="w-full">
                    <Search className="w-5 h-5 mr-2" />
                    Check Requirements
                  </Button>
                </div>
              </Card>

              {/* Live Chat Card */}
              <Card glassmorphism className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold">Live Support</h4>
                      <p className="text-white/70 text-sm">We're online now</p>
                    </div>
                  </div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                </div>
                <p className="text-white/80 text-sm mb-4">
                  Have questions? Our visa experts are ready to help you right now!
                </p>
                <Button variant="glass" className="w-full text-sm">
                  <Headphones className="w-4 h-4 mr-2" />
                  Start Chat
                </Button>
              </Card>

              {/* Success Rate Card */}
              <Card glassmorphism className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-black text-yellow-300">99%</div>
                    <p className="text-white/70 text-sm">Success Rate</p>
                  </div>
                  <div className="w-16 h-16 relative">
                    <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="stroke-white/20"
                        strokeWidth="3"
                        fill="none"
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="stroke-yellow-400"
                        strokeWidth="3"
                        fill="none"
                        strokeDasharray="99, 100"
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-yellow-400" />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Countries Flags Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-yellow-700 via-amber-800 to-yellow-900 relative overflow-hidden">
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              We provide visa facilitation for below mentioned countries...
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 max-w-6xl mx-auto">
            {/* USA */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <UsFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">United States of America</h3>
            </div>

            {/* UK */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <UkFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">UK - United Kingdom</h3>
            </div>

            {/* Australia */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <AuFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Australia</h3>
            </div>

            {/* Canada */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <CaFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Canada</h3>
            </div>

            {/* Italy */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <ItFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Italy</h3>
            </div>

            {/* Germany */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <DeFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Germany</h3>
            </div>

            {/* Turkey */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <TrFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Turkey</h3>
            </div>

            {/* Thailand */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <ThFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Thailand</h3>
            </div>

            {/* Malaysia */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <MyFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Malaysia</h3>
            </div>

            {/* Singapore */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <SgFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Singapore</h3>
            </div>

            {/* Saudi Arabia */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <SaFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Saudi Arabia</h3>
            </div>

            {/* Austria */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <AtFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Austria</h3>
            </div>

            {/* Argentina */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <ArFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Argentina</h3>
            </div>

            {/* Azerbaijan */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <AzFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Azerbaijan</h3>
            </div>

            {/* Belgium */}
            <div className="flex flex-col items-center group">
              <div className="w-24 h-16 bg-white rounded-xl shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
                <BeFlag className="w-full h-full" />
              </div>
              <h3 className="text-white font-semibold mt-4 text-center text-sm">Belgium</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-yellow-700 via-amber-800 to-yellow-900 relative overflow-hidden">
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl shadow-2xl p-8 md:p-12 border border-amber-200">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
                BOOK YOUR APPOINTMENT WITH OUR VISA EXPERTS!
              </h2>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Contact#</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="+92 XXX XXX XXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">WhatsApp</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="+92 XXX XXX XXXX"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Select Country</label>
                    <select className="w-full px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent">
                      <option>—Please choose an option—</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Australia</option>
                      <option>Germany</option>
                      <option>France</option>
                      <option>Japan</option>
                      <option>China</option>
                      <option>Singapore</option>
                      <option>Malaysia</option>
                      <option>Thailand</option>
                      <option>Turkey</option>
                      <option>UAE</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Visa Type</label>
                    <select className="w-full px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent">
                      <option>—Please choose an option—</option>
                      <option>Tourist Visa</option>
                      <option>Business Visa</option>
                      <option>Student Visa</option>
                      <option>Work Visa</option>
                      <option>Transit Visa</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Urgency</label>
                    <select className="w-full px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent">
                      <option>—Please choose an option—</option>
                      <option>Normal (7-15 days)</option>
                      <option>Express (3-7 days)</option>
                      <option>Urgent (1-3 days)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Remarks</label>
                  <textarea 
                    rows={4} 
                    className="w-full px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none"
                    placeholder="Enter any additional information or requirements"
                  />
                </div>

                <div className="flex justify-center pt-4">
                  <Button variant="primary" className="px-12 py-4 text-lg">
                    <Send className="w-5 h-5 mr-2" />
                    Submit Appointment Request
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Services Section */}
      <section id="services" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-2 bg-yellow-100 rounded-full mb-6">
              <Star className="w-5 h-5 text-yellow-600 mr-2" />
              <span className="text-yellow-800 font-bold">Our Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Comprehensive Visa Solutions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We provide end-to-end visa services to make your travel dreams a reality. From consultation to collection, we've got you covered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {visaServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="group hover:scale-105 transition-all duration-300 overflow-hidden border border-yellow-200 hover:border-yellow-400 shadow-lg hover:shadow-xl">
                  <div className="h-2 bg-gradient-to-r from-yellow-500 to-amber-500"></div>
                  <div className="p-8">
                    <div className="p-4 rounded-xl text-white mb-6 bg-gradient-to-br from-yellow-500 to-amber-500 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Icon size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                    
                    <div className="space-y-3 mb-6">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center text-gray-600 text-sm">
                          <CheckSquare size={16} className="text-yellow-500 mr-3 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between mb-4 pt-4 border-t border-yellow-100">
                      <div>
                        <div className="text-sm text-gray-500">Starting from</div>
                        <div className="font-bold text-gray-900">{service.price}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500">Duration</div>
                        <div className="font-bold text-gray-900">{service.duration}</div>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-black font-bold">
                      Learn More <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Steps Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-2 bg-yellow-100 rounded-full mb-6">
              <Target className="w-5 h-5 text-yellow-600 mr-2" />
              <span className="text-yellow-800 font-bold">Our Process</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">5-Step Simple Process</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow our streamlined five-step process to get your visa with ease and confidence.
            </p>
          </div>

          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 hidden lg:block"></div>
            <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-gray-200 lg:hidden"></div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative z-10">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="relative flex flex-col items-center text-center group">
                    <div className="w-20 h-20 rounded-full text-white mb-6 bg-gradient-to-br from-yellow-500 to-amber-500 shadow-lg ring-4 ring-white flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon size={32} />
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300 w-full border border-yellow-200 hover:border-yellow-400">
                      <div className="text-3xl font-black text-yellow-600 mb-2">0{step.step}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Countries Section */}
      <section id="countries" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-6 py-2 bg-yellow-100 rounded-full mb-6">
              <Globe className="w-5 h-5 text-yellow-600 mr-2" />
              <span className="text-yellow-800 font-bold">Destinations</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Explore Visa Options</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Find the right visa for your destination. We offer services for a wide range of countries and visa types with excellent success rates.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {visaCategories.map(category => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              return (
                <Button 
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  variant={isActive ? 'primary' : 'secondary'}
                  className={`flex items-center px-6 py-3 rounded-full transition-all duration-300 ${
                    isActive ? 'shadow-lg' : 'hover:shadow-md'
                  }`}
                >
                  <Icon size={20} className="mr-2" />
                  {category.name}
                </Button>
              );
            })}
          </div>

          {/* Countries Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredCountries.map((country, index) => {
              const FlagComponent = country.flag;
              // Get country code from country name
              const getCountryCode = (name) => {
                const codes = {
                  "United States": "US",
                  "United Kingdom": "GB",
                  "Canada": "CA",
                  "Australia": "AU",
                  "Germany": "DE",
                  "France": "FR",
                  "Japan": "JP",
                  "China": "CN",
                  "Singapore": "SG",
                  "Malaysia": "MY",
                  "Thailand": "TH",
                  "Turkey": "TR",
                  "UAE": "AE"
                };
                return codes[name] || name.substring(0, 2).toUpperCase();
              };
              
              return (
                <Card 
                  key={index} 
                  className="group hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden border border-yellow-200 hover:border-yellow-400 shadow-lg hover:shadow-xl bg-white"
                >
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 mr-4 flex items-center justify-center bg-gray-100 rounded-lg shadow-sm">
                        <span className="text-sm font-bold text-gray-700">{getCountryCode(country.name)}</span>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900">{country.name}</h3>
                        <p className="text-xs text-gray-500">{country.continent}</p>
                      </div>
                    </div>

                    <div className="space-y-2.5 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">Processing</span>
                        <span className="text-xs font-semibold text-gray-900">{country.processingTime}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">Price</span>
                        <span className="text-xs font-semibold text-gray-900">{country.price}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">Success</span>
                        <span className="text-xs font-semibold text-green-600">{country.successRate}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {country.category.slice(0, 2).map((cat, i) => (
                        <span 
                          key={i} 
                          className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded"
                        >
                          {cat}
                        </span>
                      ))}
                      {country.category.length > 2 && (
                        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded">
                          +{country.category.length - 2} more
                        </span>
                      )}
                    </div>

                    <Button variant="outline" className="w-full border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-white text-sm font-medium">
                      View Details <ArrowRight size={14} className="ml-1 inline" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-2 bg-yellow-100 rounded-full mb-6">
              <Users2 className="w-5 h-5 text-yellow-600 mr-2" />
              <span className="text-yellow-800 font-bold">Success Stories</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Thousands of satisfied customers have achieved their travel dreams with our expert visa services.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-2xl">
              <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}>
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <Card className="p-8 mx-4 border border-yellow-200 hover:border-yellow-400 shadow-lg hover:shadow-xl">
                      <div className="flex flex-col md:flex-row items-center gap-6">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="w-24 h-24 rounded-full object-cover shadow-lg"
                        />
                        <div className="flex-1 text-center md:text-left">
                          <div className="flex justify-center md:justify-start mb-3">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} size={20} className="text-yellow-500 fill-current" />
                            ))}
                          </div>
                          <p className="text-gray-600 mb-4 text-lg italic">"{testimonial.comment}"</p>
                          <div>
                            <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                            <p className="text-gray-500">{testimonial.country}</p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Testimonial Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'bg-yellow-500 w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-yellow-500 via-yellow-400 to-yellow-600 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/20 via-transparent to-yellow-600/20"></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-lg rounded-full mb-8">
              <PlaneTakeoff className="w-6 h-6 mr-3" />
              <span className="font-bold text-lg">Ready to Travel?</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black mb-6">Start Your Journey Today!</h2>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 text-white/90">
              Contact our visa experts for a free consultation and let us handle the rest. Your dream destination is just a call away!
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
              <Button 
                variant="secondary" 
                className="px-8 py-4 text-lg bg-white text-yellow-600 hover:bg-gray-100"
                onClick={() => window.open('tel:+923300499582', '_self')}
              >
                <Phone size={24} className="mr-3" />
                Call: +92 330 0499582<br />
                WhatsApp: +92 330 0499582
              </Button>
              <Button 
                variant="glass" 
                className="px-8 py-4 text-lg"
                onClick={() => window.open('mailto:visa.tours@aitravels.com', '_self')}
              >
                <Mail size={24} className="mr-3" />
                Email: visa.tours@aitravels.com
              </Button>
              <Button variant="glass" className="px-8 py-4 text-lg">
                <Send size={24} className="mr-3" />
                Get Free Quote
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <UserCheck className="w-8 h-8 mx-auto mb-2 text-white/90" />
                <p className="text-sm text-white/80">Expert Consultation</p>
              </div>
              <div className="text-center">
                <FileCheck className="w-8 h-8 mx-auto mb-2 text-white/90" />
                <p className="text-sm text-white/80">Document Preparation</p>
              </div>
              <div className="text-center">
                <ShieldCheck className="w-8 h-8 mx-auto mb-2 text-white/90" />
                <p className="text-sm text-white/80">99% Success Rate</p>
              </div>
              <div className="text-center">
                <Headphones className="w-8 h-8 mx-auto mb-2 text-white/90" />
                <p className="text-sm text-white/80">24/7 Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EnhancedVisaServices;    