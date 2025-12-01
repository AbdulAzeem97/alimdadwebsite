import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  GraduationCap, FileText, Users, Shield, CheckCircle,
  Globe, Calendar, Star, BookOpen, Award, ArrowRight,
  ChevronRight, Sparkles, Play, MapPin, Clock, DollarSign,
  Phone, Mail, MessageCircle, Target, TrendingUp, Zap,
  Heart, Coffee, Briefcase, Home, Plane, ChevronLeft,
  Menu, X, User, Search, Filter, Crown, Rocket, ShieldCheck
} from "lucide-react";

const StudentVisa = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCountry, setActiveCountry] = useState(null);
  const videoRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearInterval(testimonialInterval);
    };
  }, []);

  const heroSlides = [
    {
      title: "STUDY ABROAD",
      subtitle: "YOUR DREAMS AWAIT",
      description: "Turn your international education dreams into reality with our expert visa guidance and 95% success rate.",
      accent: "DREAMS",
      bgImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2940&auto=format&fit=crop",
      features: ["Expert Guidance", "Fast Processing", "24/7 Support"]
    },
    {
      title: "VISA SUCCESS",
      subtitle: "GUARANTEED SUPPORT",
      description: "Join 50,000+ successful students who achieved their study abroad goals with our comprehensive support.",
      accent: "SUCCESS",
      bgImage: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?q=80&w=2940&auto=format&fit=crop",
      features: ["95% Success Rate", "Money Back Guarantee", "Interview Training"]
    },
    {
      title: "GLOBAL EDUCATION",
      subtitle: "WORLD-CLASS UNIVERSITIES",
      description: "Access top universities in UK, USA, Canada, Australia, Germany & New Zealand with full scholarship guidance.",
      accent: "GLOBAL",
      bgImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2940&auto=format&fit=crop",
      features: ["Top Universities", "Scholarship Assistance", "Career Guidance"]
    }
  ];

  const countries = [
    {
      name: "United Kingdom",
      flag: "🇬🇧",
      visaType: "Student Visa (Tier 4)",
      processingTime: "3-6 weeks",
      cost: "£363",
      successRate: "98%",
      bgImage: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&fit=crop",
      requirements: ["University acceptance letter", "Financial proof (£1,334/month)", "English proficiency (IELTS 6.0+)", "TB test certificate"],
      description: "Access world-renowned universities like Oxford, Cambridge, and Imperial College London.",
      topUniversities: ["University of Oxford", "University of Cambridge", "Imperial College London", "UCL"],
      workRights: "20 hours/week during studies, full-time during holidays",
      pathwayToPR: "Graduate Route visa available"
    },
    {
      name: "Canada",
      flag: "🇨🇦",
      visaType: "Study Permit",
      processingTime: "4-8 weeks",
      cost: "CAD $150",
      successRate: "96%",
      bgImage: "https://images.unsplash.com/photo-1517935706615-2717063c2225?q=80&w=800&fit=crop",
      requirements: ["Letter of acceptance", "Proof of funds (CAD $10,000+)", "Medical exam", "Biometrics"],
      description: "Study in Canada's top universities with post-graduation work opportunities.",
      topUniversities: ["University of Toronto", "McGill University", "UBC", "University of Waterloo"],
      workRights: "20 hours/week during studies",
      pathwayToPR: "Express Entry system available"
    },
    {
      name: "Australia",
      flag: "🇦🇺",
      visaType: "Student Visa (500)",
      processingTime: "4-12 weeks",
      cost: "AUD $650",
      successRate: "94%",
      bgImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&fit=crop",
      requirements: ["CoE from institution", "Financial capacity (AUD $21,041/year)", "Health insurance (OSHC)", "English test results"],
      description: "Experience world-class education in Australia's Group of Eight universities.",
      topUniversities: ["Australian National University", "University of Melbourne", "University of Sydney", "UNSW"],
      workRights: "40 hours/fortnight during studies",
      pathwayToPR: "SkillSelect points system"
    },
    {
      name: "United States",
      flag: "🇺🇸",
      visaType: "F-1 Student Visa",
      processingTime: "2-4 weeks",
      cost: "$160",
      successRate: "92%",
      bgImage: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=800&fit=crop",
      requirements: ["I-20 form from university", "SEVIS fee ($350)", "Financial documents", "Visa interview"],
      description: "Study at Ivy League universities and access the world's largest economy.",
      topUniversities: ["Harvard University", "MIT", "Stanford University", "Princeton University"],
      workRights: "On-campus work allowed, CPT/OPT for practical training",
      pathwayToPR: "H-1B visa pathway available"
    },
    {
      name: "Germany",
      flag: "🇩🇪",
      visaType: "National Visa",
      processingTime: "6-12 weeks",
      cost: "€75",
      successRate: "90%",
      bgImage: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800&fit=crop",
      requirements: ["University admission", "Blocked account (€11,208)", "Health insurance", "Academic records"],
      description: "Study tuition-free at world-class German universities with strong industry connections.",
      topUniversities: ["Technical University of Munich", "University of Heidelberg", "Humboldt University", "RWTH Aachen"],
      workRights: "120 full days or 240 half days per year",
      pathwayToPR: "EU Blue Card available after graduation"
    },
    {
      name: "New Zealand",
      flag: "🇳🇿",
      visaType: "Student Visa",
      processingTime: "4-6 weeks",
      cost: "NZD $375",
      successRate: "97%",
      bgImage: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?q=80&w=800&fit=crop",
      requirements: ["Offer of place", "Evidence of funds (NZD $15,000/year)", "Medical certificate", "Character requirements"],
      description: "Experience innovative education in New Zealand's stunning natural environment.",
      topUniversities: ["University of Auckland", "University of Otago", "Victoria University", "University of Canterbury"],
      workRights: "20 hours/week during studies",
      pathwayToPR: "Skilled Migrant Category available"
    }
  ];

  const services = [
    {
      title: "Visa Consultation",
      description: "Free personalized consultation to determine the best visa pathway for your goals",
      icon: <Users className="w-8 h-8 text-yellow-500" />,
      features: ["Country Selection", "University Matching", "Pathway Planning", "Timeline Creation"]
    },
    {
      title: "Document Preparation",
      description: "Complete assistance with all visa documentation and application requirements",
      icon: <FileText className="w-8 h-8 text-yellow-500" />,
      features: ["Document Checklist", "SOP Writing", "Financial Planning", "Form Completion"]
    },
    {
      title: "Interview Training",
      description: "Mock interviews and coaching to ensure you're fully prepared for visa interviews",
      icon: <Target className="w-8 h-8 text-yellow-500" />,
      features: ["Mock Interviews", "Common Questions", "Confidence Building", "Cultural Training"]
    },
    {
      title: "Post-Arrival Support",
      description: "Ongoing support after you arrive, including accommodation and orientation assistance",
      icon: <Heart className="w-8 h-8 text-yellow-500" />,
      features: ["Airport Pickup", "Accommodation", "Bank Account", "Orientation Program"]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      country: "UK",
      university: "University of Cambridge",
      image: "https://images.unsplash.com/photo-1494790108755-2616c4b7bb87?w=150&h=150&fit=crop&crop=face",
      quote: "Thanks to their expert guidance, I got into Cambridge! The visa process was seamless and stress-free.",
      rating: 5,
      course: "Masters in Engineering"
    },
    {
      name: "Michael Chen",
      country: "Canada",
      university: "University of Toronto",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      quote: "From application to arrival, they supported me every step. Now I'm studying at my dream university!",
      rating: 5,
      course: "MBA Program"
    },
    {
      name: "Priya Sharma",
      country: "Australia",
      university: "University of Melbourne",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      quote: "Professional, reliable, and incredibly helpful. I couldn't have done this without their expertise!",
      rating: 5,
      course: "PhD in Medicine"
    }
  ];

  const stats = [
    { number: "50,000+", label: "Students Helped", icon: <Users className="w-8 h-8 text-yellow-600" /> },
    { number: "95%", label: "Success Rate", icon: <TrendingUp className="w-8 h-8 text-yellow-600" /> },
    { number: "25+", label: "Countries", icon: <Globe className="w-8 h-8 text-yellow-600" /> },
    { number: "20+", label: "Years Experience", icon: <Award className="w-8 h-8 text-yellow-600" /> }
  ];

  
  const ChatBot = () => (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        className="bg-yellow-500 text-white rounded-full p-4 shadow-lg hover:scale-110 transition-all duration-300"
        onClick={() => alert('Chat support coming soon!')}
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50 overflow-hidden">
      <Header />

      {/* Hero Section - Optimized for Viewport */}
      <section id="home" className="relative min-h-[calc(100vh-120px)] md:min-h-[calc(100vh-140px)] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
            style={{ backgroundImage: `url(${heroSlides[currentSlide].bgImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/80 via-amber-800/70 to-yellow-900/80" />
        </div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between py-24 md:py-0">
          {/* Left Content */}
          <div className="text-center md:text-left md:w-1/2 mb-12 md:mb-0">
            <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-500/25 to-amber-400/25 rounded-full border border-yellow-400/30 backdrop-blur-lg mb-6">
                <GraduationCap className="w-6 h-6 mr-3 text-yellow-300" />
                <span className="text-yellow-200 font-semibold">Study Abroad Experts</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.85] tracking-tighter mb-6 text-white">
                <span className="block">{heroSlides[currentSlide].title}</span>
                <span className="block bg-gradient-to-r from-yellow-400 to-amber-300 bg-clip-text text-transparent">
                  {heroSlides[currentSlide].accent}
                </span>
              </h1>
              <h2 className="text-2xl lg:text-3xl font-bold text-yellow-300 mb-6">
                {heroSlides[currentSlide].subtitle}
              </h2>
              <p className="text-xl lg:text-2xl text-white/95 max-w-4xl mb-8">
                {heroSlides[currentSlide].description}
              </p>
            </div>

            <div className={`flex flex-col sm:flex-row gap-6 justify-center md:justify-start items-center mt-8 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <Button size="lg" className="bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-8 py-4 text-lg font-bold shadow-xl hover:scale-105 transition-all duration-300 hover:from-yellow-600 hover:to-amber-600">
                <BookOpen className="w-6 h-6 mr-3" />
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-3" />
              </Button>
              <Button variant="outline" size="lg" className="text-white border-white/50 hover:bg-white/10 hover:text-white px-8 py-4 text-lg font-semibold backdrop-blur-sm">
                <Calendar className="w-6 h-6 mr-3" />
                Free Consultation
              </Button>
            </div>
          </div>

          {/* Right Features Box (Glassmorphism) */}
          <div className="md:w-1/2 flex justify-center md:justify-end">
            <div className={`bg-white/10 backdrop-blur-lg p-8 md:p-12 w-full max-w-md rounded-3xl border border-white/20 shadow-2xl transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <div className="flex flex-col items-center space-y-6">
                <div className="text-center mb-4">
                  <Crown className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
                  <h3 className="text-3xl font-bold text-white mb-2">Why Choose Us?</h3>
                  <p className="text-yellow-200/80">Your success is our priority</p>
                </div>
                {heroSlides[currentSlide].features.map((feature, idx) => (
                  <div key={idx} className="flex items-center w-full bg-white/10 p-4 rounded-xl border border-white/20">
                    <CheckCircle className="w-6 h-6 text-yellow-400 mr-4" />
                    <span className="text-lg text-white font-medium">{feature}</span>
                  </div>
                ))}
                <Button className="w-full bg-gradient-to-r from-yellow-500 to-amber-500 text-white mt-4 hover:from-yellow-600 hover:to-amber-600">
                  <Play className="w-5 h-5 mr-2" />
                  Watch Success Stories
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Navigation */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-yellow-400 scale-125' : 'bg-white/40 hover:bg-white/60'
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-600 to-amber-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-yellow-200 mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-4xl lg:text-5xl font-black text-white mb-2">{stat.number}</div>
                <div className="text-yellow-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries Section */}
      <section id="countries" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-8 py-3 text-lg mb-6">
              <Globe className="w-5 h-5 mr-2" />
              Popular Study Destinations
            </Badge>
            <h2 className="text-5xl lg:text-6xl font-black text-gray-800 mb-6">
              Explore Your <span className="text-yellow-600">Dream Destination</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from the world's top study destinations with our comprehensive visa support and university partnerships.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {countries.map((country, index) => (
              <Card
                key={index}
                className={`group hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2 border-2 ${
                  activeCountry === index ? 'ring-4 ring-yellow-400 scale-105 border-yellow-400' : 'border-gray-200 hover:border-yellow-300'
                }`}
                onClick={() => setActiveCountry(activeCountry === index ? null : index)}
              >
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img
                    src={country.bgImage}
                    alt={country.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-yellow-500 text-black">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      {country.successRate}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-4xl mb-2">{country.flag}</div>
                    <h3 className="text-xl font-bold">{country.name}</h3>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="mb-4">
                    <Badge variant="outline" className="border-yellow-400 text-yellow-700 mb-2">
                      {country.visaType}
                    </Badge>
                    <p className="text-gray-600 text-sm">{country.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-yellow-600" />
                      <span>{country.processingTime}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-yellow-600" />
                      <span>{country.cost}</span>
                    </div>
                  </div>

                  {activeCountry === index && (
                    <div className="mt-4 space-y-4 animate-in slide-in-from-top duration-300">
                      <div>
                        <h4 className="font-semibold text-lg flex items-center text-gray-800">
                          <FileText className="w-5 h-5 mr-2 text-yellow-600" />
                          Key Requirements
                        </h4>
                        <ul className="list-disc list-inside mt-2 text-sm text-gray-600 space-y-1">
                          {country.requirements.map((req, i) => (
                            <li key={i}>{req}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg flex items-center text-gray-800">
                          <GraduationCap className="w-5 h-5 mr-2 text-yellow-600" />
                          Top Universities
                        </h4>
                        <ul className="list-disc list-inside mt-2 text-sm text-gray-600 space-y-1">
                          {country.topUniversities.map((uni, i) => (
                            <li key={i}>{uni}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg flex items-center text-gray-800">
                          <Briefcase className="w-5 h-5 mr-2 text-yellow-600" />
                          Work Rights
                        </h4>
                        <p className="mt-2 text-sm text-gray-600">{country.workRights}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg flex items-center text-gray-800">
                          <Home className="w-5 h-5 mr-2 text-yellow-600" />
                          Pathway to PR
                        </h4>
                        <p className="mt-2 text-sm text-gray-600">{country.pathwayToPR}</p>
                      </div>
                      <Button className="w-full mt-4 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white">
                        Apply for {country.name}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-br from-yellow-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-8 py-3 text-lg mb-6">
              <Zap className="w-5 h-5 mr-2" />
              Our Comprehensive Services
            </Badge>
            <h2 className="text-5xl lg:text-6xl font-black text-gray-800 mb-6">
              Your Journey, <span className="text-yellow-600">Our Expertise</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From the first consultation to your arrival, we cover every aspect of your study abroad process.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="flex flex-col items-center text-center p-8 group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-gray-200 hover:border-yellow-300 bg-white">
                <div className="bg-gradient-to-r from-yellow-500 to-amber-500 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-800">{service.title}</CardTitle>
                  <CardDescription className="text-sm mt-2 text-gray-600">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-4">
                  <ul className="text-left space-y-2 text-gray-600 text-sm">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <ChevronRight className="w-4 h-4 mr-2 text-yellow-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-8 py-3 text-lg mb-6">
              <Heart className="w-5 h-5 mr-2" />
              Success Stories
            </Badge>
            <h2 className="text-5xl lg:text-6xl font-black text-gray-800 mb-6">
              What Our <span className="text-yellow-600">Students Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Read testimonials from students who successfully navigated their visa process with us.
            </p>
          </div>

          <div className="relative">
            <div className="w-full overflow-hidden">
              <div
                className="flex transition-transform duration-500"
                style={{ transform: `translateX(-${currentTestimonial * 100 / (window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3)}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="min-w-full md:min-w-[50%] lg:min-w-[33.33%] p-4 flex-shrink-0">
                    <Card className="p-8 h-full flex flex-col justify-between border-2 border-gray-200 hover:border-yellow-300 bg-white">
                      <CardContent className="p-0">
                        <p className="text-lg italic mb-6 text-gray-700">"{testimonial.quote}"</p>
                        <div className="flex items-center space-x-4">
                          <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover" />
                          <div>
                            <p className="font-semibold text-lg text-gray-800">{testimonial.name}</p>
                            <p className="text-yellow-600 flex items-center space-x-1 mt-1">
                              {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                            </p>
                            <p className="text-gray-600 text-sm mt-1">{testimonial.course} at {testimonial.university}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="bg-white/80 hover:bg-white text-gray-800 border border-gray-200"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="bg-white/80 hover:bg-white text-gray-800 border border-gray-200"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-yellow-500 to-amber-500">
        <div className="container mx-auto px-4 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl lg:text-6xl font-black mb-4 leading-tight">
              Ready to <span className="underline decoration-wavy decoration-white">Start Your Journey?</span>
            </h2>
            <p className="text-xl lg:text-2xl text-yellow-100 mb-8 max-w-3xl mx-auto">
              Book a free consultation with our visa experts and take the first step towards your international education.
            </p>
            <Button
              size="lg"
              className="bg-white text-yellow-600 px-10 py-6 text-xl font-bold shadow-2xl hover:scale-105 transition-all duration-300 hover:bg-gray-100"
            >
              <Calendar className="w-6 h-6 mr-3" />
              Book Your Free Consultation
              <ArrowRight className="w-5 h-5 ml-3" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <ChatBot />
    </div>

  );
};

export default StudentVisa;