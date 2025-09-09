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
  PlaneTakeoff, CalendarCheck, UserCheck, FileCheck, Send, UserPlus,
  Building2, TreePine, Scale
} from "lucide-react";

// Mock flag components - replace with actual flag SVGs
const UsFlag = () => <div className="w-full h-full bg-red-500 flex items-center justify-center text-white text-xs font-bold">US</div>;
const UkFlag = () => <div className="w-full h-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">UK</div>;
const CaFlag = () => <div className="w-full h-full bg-red-600 flex items-center justify-center text-white text-xs font-bold">CA</div>;
const AuFlag = () => <div className="w-full h-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">AU</div>;
const DeFlag = () => <div className="w-full h-full bg-black flex items-center justify-center text-white text-xs font-bold">DE</div>;
const FrFlag = () => <div className="w-full h-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">FR</div>;
const NzFlag = () => <div className="w-full h-full bg-blue-800 flex items-center justify-center text-white text-xs font-bold">NZ</div>;
const SeFlag = () => <div className="w-full h-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">SE</div>;
const NoFlag = () => <div className="w-full h-full bg-red-700 flex items-center justify-center text-white text-xs font-bold">NO</div>;
const DkFlag = () => <div className="w-full h-full bg-red-600 flex items-center justify-center text-white text-xs font-bold">DK</div>;

// Background images for slider
const heroImages = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2835&q=80',
  'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=2835&q=80',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2835&q=80',
  'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=2835&q=80',
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2835&q=80'
];

// Data Definitions
const immigrationCategories = [
  { id: 'all', name: 'All Programs', icon: Globe },
  { id: 'skilled', name: 'Skilled Workers', icon: Briefcase },
  { id: 'family', name: 'Family Sponsorship', icon: Heart },
  { id: 'business', name: 'Business Immigration', icon: Building2 },
  { id: 'investor', name: 'Investor Programs', icon: CreditCard },
  { id: 'refugee', name: 'Refugee Protection', icon: Shield }
];

const countries = [
  { 
    name: "Canada", 
    flag: CaFlag, 
    continent: "North America", 
    processingTime: "12-18 Months", 
    price: "CAD $550-$1,325", 
    category: ["skilled", "family", "business", "investor"], 
    difficulty: "Medium", 
    requirements: ["Language Proficiency", "Educational Assessment", "Work Experience", "Medical Exam"], 
    successRate: "85%", 
    popular: true,
    description: "Express Entry system offers multiple pathways to permanent residence",
    programs: ["Federal Skilled Worker", "Canadian Experience Class", "Provincial Nominee Program", "Family Class"],
    pointsRequired: "470+ CRS Points",
    settlementFunds: "CAD $13,310 (Single)"
  },
  { 
    name: "Australia", 
    flag: AuFlag, 
    continent: "Oceania", 
    processingTime: "8-12 Months", 
    price: "AUD $4,240-$4,640", 
    category: ["skilled", "family", "business"], 
    difficulty: "Medium", 
    requirements: ["Skills Assessment", "English Test", "Points Test", "Health & Character"], 
    successRate: "82%", 
    popular: true,
    description: "SkillSelect system for skilled migration with excellent quality of life",
    programs: ["Skilled Independent", "Skilled Nominated", "Family Stream", "Business Innovation"],
    pointsRequired: "65+ Points",
    settlementFunds: "AUD $20,000+"
  },
  { 
    name: "United States", 
    flag: UsFlag, 
    continent: "North America", 
    processingTime: "1-3 Years", 
    price: "$535-$3,675", 
    category: ["skilled", "family", "business", "investor"], 
    difficulty: "Hard", 
    requirements: ["Petition Approval", "Priority Date Current", "Medical Exam", "Interview"], 
    successRate: "78%", 
    popular: true,
    description: "Multiple pathways including employment-based and family-based immigration",
    programs: ["EB-1 Priority Workers", "EB-5 Investor", "Family-Based", "Diversity Visa"],
    pointsRequired: "Merit-Based",
    settlementFunds: "$15,000+"
  },
  { 
    name: "United Kingdom", 
    flag: UkFlag, 
    continent: "Europe", 
    processingTime: "3-6 Months", 
    price: "£1,048-£3,250", 
    category: ["skilled", "family", "business", "investor"], 
    difficulty: "Medium", 
    requirements: ["Job Offer", "English Proficiency", "Maintenance Funds", "Tuberculosis Test"], 
    successRate: "80%", 
    popular: true,
    description: "Points-based system with various skilled worker routes",
    programs: ["Skilled Worker", "Global Talent", "Innovator Founder", "Family Visa"],
    pointsRequired: "70+ Points",
    settlementFunds: "£2,530 (90 days)"
  },
  { 
    name: "Germany", 
    flag: DeFlag, 
    continent: "Europe", 
    processingTime: "2-6 Months", 
    price: "€75-€260", 
    category: ["skilled", "family", "business"], 
    difficulty: "Medium", 
    requirements: ["Qualification Recognition", "Job Offer", "German Language", "Integration Course"], 
    successRate: "88%", 
    popular: true,
    description: "EU Blue Card and skilled immigration opportunities in Europe's largest economy",
    programs: ["EU Blue Card", "Skilled Immigration Act", "Family Reunification", "Self-Employment"],
    pointsRequired: "Qualification-Based",
    settlementFunds: "€11,208/year"
  },
  { 
    name: "France", 
    flag: FrFlag, 
    continent: "Europe", 
    processingTime: "3-8 Months", 
    price: "€99-€412", 
    category: ["skilled", "family", "business"], 
    difficulty: "Medium", 
    requirements: ["French Language", "Qualification Recognition", "Integration Contract", "Health Insurance"], 
    successRate: "75%", 
    popular: false,
    description: "Talent Passport and various residence permits for skilled professionals",
    programs: ["Talent Passport", "Skills and Talents", "Family Reunification", "Entrepreneur"],
    pointsRequired: "Merit-Based",
    settlementFunds: "€615/month"
  },
  { 
    name: "New Zealand", 
    flag: NzFlag, 
    continent: "Oceania", 
    processingTime: "6-12 Months", 
    price: "NZ $530-$3,085", 
    category: ["skilled", "family", "business", "investor"], 
    difficulty: "Medium", 
    requirements: ["Points Assessment", "English Proficiency", "Health & Character", "Settlement Funds"], 
    successRate: "84%", 
    popular: true,
    description: "Skilled Migrant Category with beautiful natural environment and work-life balance",
    programs: ["Skilled Migrant", "Family Category", "Investor Category", "Entrepreneur"],
    pointsRequired: "160+ Points",
    settlementFunds: "NZ $4,200/month"
  },
  { 
    name: "Sweden", 
    flag: SeFlag, 
    continent: "Europe", 
    processingTime: "4-8 Months", 
    price: "SEK 1,000-2,000", 
    category: ["skilled", "family", "business"], 
    difficulty: "Easy", 
    requirements: ["Job Offer", "Maintenance Requirement", "Insurance Coverage", "Clean Criminal Record"], 
    successRate: "90%", 
    popular: true,
    description: "Work permit leading to permanent residence with excellent social benefits",
    programs: ["Work Permit", "Family Reunification", "Self-Employment", "EU Blue Card"],
    pointsRequired: "No Points System",
    settlementFunds: "SEK 19,600/month"
  },
  { 
    name: "Norway", 
    flag: NoFlag, 
    continent: "Europe", 
    processingTime: "2-6 Months", 
    price: "NOK 600-5,900", 
    category: ["skilled", "family", "business"], 
    difficulty: "Easy", 
    requirements: ["Job Offer", "Sufficient Funds", "Insurance", "Norwegian Language (for PR)"], 
    successRate: "92%", 
    popular: true,
    description: "High standard of living with strong economy and social welfare system",
    programs: ["Work Permit", "Family Immigration", "Skilled Worker", "Self-Employment"],
    pointsRequired: "No Points System",
    settlementFunds: "NOK 264,264/year"
  },
  { 
    name: "Denmark", 
    flag: DkFlag, 
    continent: "Europe", 
    processingTime: "2-4 Months", 
    price: "DKK 3,280-6,070", 
    category: ["skilled", "family", "business"], 
    difficulty: "Medium", 
    requirements: ["Job Offer", "Salary Threshold", "Language Requirements", "Integration Plan"], 
    successRate: "87%", 
    popular: false,
    description: "Green Card scheme and positive lists for skilled professionals",
    programs: ["Pay Limit Scheme", "Positive List", "Family Reunification", "Start-up Denmark"],
    pointsRequired: "100+ Points (Green Card)",
    settlementFunds: "DKK 50,000"
  }
];

const immigrationServices = [
  { 
    title: "Immigration Assessment", 
    description: "Comprehensive evaluation of your immigration options and eligibility", 
    icon: UserCheck, 
    color: "from-yellow-500 to-amber-600", 
    features: ["Eligibility Assessment", "Country Comparison", "Program Selection", "Timeline Planning"],
    price: "Free",
    duration: "1 hour"
  },
  { 
    title: "Document Preparation", 
    description: "Professional assistance with all immigration documentation", 
    icon: FileText, 
    color: "from-amber-500 to-yellow-600", 
    features: ["Document Collection", "Form Completion", "Translation Services", "Certification"],
    price: "From PKR 25,000",
    duration: "2-4 weeks"
  },
  { 
    title: "Application Management", 
    description: "Complete management of your immigration application process", 
    icon: UserPlus, 
    color: "from-gray-800 to-gray-600", 
    features: ["Application Submission", "Government Communication", "Status Tracking", "Updates & Follow-up"],
    price: "From PKR 50,000",
    duration: "Throughout process"
  },
  { 
    title: "Settlement Services", 
    description: "Pre and post-landing services to help you settle successfully", 
    icon: Home, 
    color: "from-orange-500 to-orange-600", 
    features: ["Pre-landing Orientation", "Airport Reception", "Initial Settlement", "Community Integration"],
    price: "From PKR 30,000",
    duration: "6 months"
  }
];

const processSteps = [
  { step: 1, title: "Initial Assessment", description: "Free consultation to determine your best immigration pathway", icon: Search, color: "from-yellow-500 to-amber-600" },
  { step: 2, title: "Documentation", description: "Gather and prepare all required documents and certificates", icon: FileText, color: "from-amber-500 to-yellow-600" },
  { step: 3, title: "Application Submission", description: "Submit your application to immigration authorities", icon: Upload, color: "from-gray-800 to-gray-600" },
  { step: 4, title: "Processing & Follow-up", description: "Monitor application status and provide regular updates", icon: Clock3, color: "from-orange-500 to-orange-600" },
  { step: 5, title: "Settlement Support", description: "Pre-landing and post-arrival settlement assistance", icon: Heart, color: "from-yellow-500 to-yellow-600" }
];

const testimonials = [
  {
    name: "Amjad Ali",
    country: "Canada PR",
    rating: 5,
    comment: "AL IMDAD TRAVELS made our Canadian immigration dream come true! Professional service throughout the 15-month process.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
  },
  {
    name: "Salma Ahmed",
    country: "Australia PR",
    rating: 5,
    comment: "Excellent guidance for Australian skilled migration. They handled everything from skills assessment to final approval.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150"
  },
  {
    name: "Hassan Khan",
    country: "UK Settlement",
    rating: 5,
    comment: "Got my UK settlement visa approved with their expert help. Highly recommend for family immigration cases.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
  }
];

const quickStats = [
  { number: "20+", label: "Years Experience", icon: Award },
  { number: "95%", label: "Success Rate", icon: TrendingUp },
  { number: "10,000+", label: "Successful Cases", icon: Users2 },
  { number: "25+", label: "Countries", icon: Globe }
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

const Immigration = () => {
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
      
      {/* Enhanced Hero Section with Immigration Theme */}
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
                <UserCheck className="w-6 h-6 mr-3 text-yellow-300" />
                <span className="text-white font-bold text-lg">Immigration Specialists</span>
                <Globe className="w-6 h-6 ml-3 text-yellow-300" />
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-black leading-tight">
                  <div className="relative inline-block mb-2">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-yellow-200 to-white drop-shadow-2xl">
                      PERMANENT
                    </span>
                  </div>
                  <br/>
                  <div className="relative inline-block mb-2">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-300">
                      RESIDENCE
                    </span>
                    <Sparkles className="absolute -top-4 -right-8 w-12 h-12 text-yellow-400 animate-pulse" />
                  </div>
                  <br/>
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-yellow-200 to-white">
                    SOLUTIONS
                  </span>
                </h1>

                <div className="space-y-3 max-w-2xl">
                  <p className="text-xl md:text-2xl text-white/95 font-medium leading-relaxed">
                    Achieve your immigration dreams with{' '}
                    <span className="font-bold text-yellow-300">95% success rate</span>{' '}
                    across 25+ countries
                  </p>
                  <p className="text-lg text-white/80">
                    Professional immigration services by{' '}
                    <span className="font-bold text-yellow-300">AL IMDAD TRAVELS</span>{' '}
                    - Your pathway to permanent residence
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" className="px-8 py-4 text-lg">
                  <UserCheck className="w-6 h-6 mr-2" />
                  Free Assessment
                </Button>
                <Button variant="glass" className="px-8 py-4 text-lg">
                  <Play className="w-6 h-6 mr-2" />
                  Success Stories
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

            {/* Right Side - Immigration Assessment Form */}
            <div className={`space-y-6 transition-all duration-2000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
              
              {/* Assessment Form Card */}
              <Card glassmorphism className="p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Scale className="w-8 h-8 text-yellow-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Immigration Assessment</h3>
                  <p className="text-white/70">Discover your immigration options</p>
                </div>
                
                <div className="space-y-4">
                  <select className="w-full p-3 bg-white/90 backdrop-blur-lg border border-white/30 rounded-lg text-gray-800 font-medium shadow-lg">
                    <option value="" className="text-gray-600">Select Preferred Country</option>
                    <option value="canada" className="text-gray-800">Canada</option>
                    <option value="australia" className="text-gray-800">Australia</option>
                    <option value="usa" className="text-gray-800">United States</option>
                    <option value="uk" className="text-gray-800">United Kingdom</option>
                    <option value="germany" className="text-gray-800">Germany</option>
                  </select>
                  
                  <select className="w-full p-3 bg-white/90 backdrop-blur-lg border border-white/30 rounded-lg text-gray-800 font-medium shadow-lg">
                    <option value="" className="text-gray-600">Immigration Category</option>
                    <option value="skilled" className="text-gray-800">Skilled Worker</option>
                    <option value="business" className="text-gray-800">Business Immigration</option>
                    <option value="family" className="text-gray-800">Family Sponsorship</option>
                    <option value="investor" className="text-gray-800">Investor Program</option>
                  </select>
                  
                  <Button variant="primary" className="w-full">
                    <Search className="w-5 h-5 mr-2" />
                    Start Assessment
                  </Button>
                </div>
              </Card>

              {/* Contact Card */}
              <Card glassmorphism className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold">Expert Consultation</h4>
                      <p className="text-white/70 text-sm">Call us now</p>
                    </div>
                  </div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                </div>
                <p className="text-white/80 text-sm mb-4">
                  Speak with our immigration lawyers for personalized guidance on your case.
                </p>
                <Button variant="glass" className="w-full text-sm">
                  <Phone className="w-4 h-4 mr-2" />
                  +92 333 0221141
                </Button>
              </Card>

              {/* Success Guarantee */}
              <Card glassmorphism className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-black text-yellow-300">95%</div>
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
                        strokeDasharray="95, 100"
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6 text-yellow-400" />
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

      {/* Enhanced Services Section */}
      <section id="services" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-2 bg-yellow-100 rounded-full mb-6">
              <Star className="w-5 h-5 text-yellow-600 mr-2" />
              <span className="text-yellow-800 font-bold">Our Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Complete Immigration Solutions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From initial assessment to final settlement, we provide comprehensive immigration services tailored to your unique situation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {immigrationServices.map((service, index) => {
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
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">5-Step Immigration Process</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our proven step-by-step approach ensures your immigration application is handled professionally from start to finish.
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
              <span className="text-yellow-800 font-bold">Immigration Destinations</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Popular Immigration Countries</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explore permanent residence opportunities in top immigration-friendly countries with established programs for skilled professionals.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {immigrationCategories.map(category => {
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCountries.map((country, index) => {
              const FlagComponent = country.flag;
              return (
                <Card 
                  key={index} 
                  className="group hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden border border-yellow-200 hover:border-yellow-400 shadow-lg hover:shadow-xl"
                >
                  <div className="relative">
                    <div className="h-3 bg-gradient-to-r from-yellow-500 to-amber-500"></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 mr-4 rounded-full overflow-hidden shadow-md ring-2 ring-gray-100">
                        <FlagComponent />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{country.name}</h3>
                        <p className="text-sm text-gray-500">{country.continent}</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Clock4 size={16} className="text-gray-400 mr-2" />
                          <span className="text-sm text-gray-600">Processing</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">{country.processingTime}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <DollarSign size={16} className="text-gray-400 mr-2" />
                          <span className="text-sm text-gray-600">Fees</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">{country.price}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <ThumbsUp size={16} className="text-gray-400 mr-2" />
                          <span className="text-sm text-gray-600">Success</span>
                        </div>
                        <span className="text-sm font-semibold text-green-600">{country.successRate}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Target size={16} className="text-gray-400 mr-2" />
                          <span className="text-sm text-gray-600">Points</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">{country.pointsRequired}</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs text-gray-600 mb-2">{country.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {country.category.slice(0, 3).map((cat, i) => (
                        <Badge 
                          key={i} 
                          className="bg-yellow-100 text-yellow-800 text-xs"
                        >
                          {cat}
                        </Badge>
                      ))}
                    </div>

                    <Button variant="outline" className="w-full border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-black font-bold group-hover:border-yellow-500">
                      View Details <ArrowRight size={16} className="ml-2" />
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
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Immigration Success Stories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Read testimonials from families who successfully immigrated to their dream countries with our professional assistance.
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
              <span className="font-bold text-lg">Start Your New Life Today!</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black mb-6">Ready to Immigrate?</h2>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 text-white/90">
              Contact our immigration experts for a free assessment and begin your journey to permanent residence in your dream country!
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
              <Button variant="secondary" className="px-8 py-4 text-lg bg-white text-yellow-600 hover:bg-gray-100">
                <Phone size={24} className="mr-3" />
                Call: +92 333 0221141<br />
                WhatsApp: +92 333 022 1141
              </Button>
              <Button variant="glass" className="px-8 py-4 text-lg">
                <UserCheck size={24} className="mr-3" />
                Free Assessment
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <UserCheck className="w-8 h-8 mx-auto mb-2 text-white/90" />
                <p className="text-sm text-white/80">Expert Assessment</p>
              </div>
              <div className="text-center">
                <FileCheck className="w-8 h-8 mx-auto mb-2 text-white/90" />
                <p className="text-sm text-white/80">Document Support</p>
              </div>
              <div className="text-center">
                <ShieldCheck className="w-8 h-8 mx-auto mb-2 text-white/90" />
                <p className="text-sm text-white/80">95% Success Rate</p>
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

export default Immigration;