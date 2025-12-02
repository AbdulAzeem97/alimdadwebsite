import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star, Clock, Users, Shield, CheckCircle, MapPin, Calendar, Plane, Moon, ChevronLeft, ChevronRight, X, Phone, Mail, Send, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

// Import your high-quality images
import makkahImage from "@/assets/hero-mosque.jpg";
import medinaImage from "@/assets/medina-mosque.jpg";
import sliderImage3 from "@/assets/kaaba-hajj.jpg";

// Import Umrah package images
import umrah1Image from "@/assets/1.jpeg";
import umrah2Image from "@/assets/2.jpeg";
import umrah3Image from "@/assets/3.jpeg";
import umrah4Image from "@/assets/4.jpeg";
import umrah5Image from "@/assets/5.jpeg";

const Umrah = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    package: '',
    message: ''
  });
  const images = [makkahImage, medinaImage, sliderImage3];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(timer);
  }, [images.length]);

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToPrev = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const handlePackageClick = (pkg) => {
    setSelectedPackage(pkg);
    setIsModalOpen(true);
    setZoomLevel(1);
    setImagePosition({ x: 0, y: 0 });
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPackage(null);
    setZoomLevel(1);
    setImagePosition({ x: 0, y: 0 });
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.25, 0.5));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
    setImagePosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    if (zoomLevel > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - imagePosition.x, y: e.clientY - imagePosition.y });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && zoomLevel > 1) {
      setImagePosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      setZoomLevel(prev => Math.max(0.5, Math.min(3, prev + delta)));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      package: '',
      message: ''
    });
  };

  const packages = [
    {
      name: "Umrah 1",
      price: "PKR 220,000",
      duration: "15 Days",
      hotel: "5-Star Luxury Hotels",
      image: umrah1Image,
      features: [
        "Premium Visa Processing",
        "Business Class Flights",
        "5-Star Luxury Hotels",
        "All Gourmet Meals",
        "Private VIP Transport",
        "Personal Expert Guide",
        "Exclusive Ziyarat Tours",
        "24/7 Concierge Service"
      ]
    },
    {
      name: "Umrah 2",
      price: "PKR 180,000",
      duration: "12 Days",
      hotel: "4-Star Premium Hotels",
      image: umrah2Image,
      features: [
        "Fast Visa Processing",
        "Economy Class Flights",
        "4-Star Premium Hotels",
        "Breakfast & Dinner",
        "Comfortable Transport",
        "Experienced Guide",
        "Comprehensive Ziyarat",
        "24/7 Support"
      ]
    },
    {
      name: "Umrah 3",
      price: "PKR 150,000",
      duration: "10 Days",
      hotel: "3-Star Quality Hotels",
      image: umrah3Image,
      features: [
        "Standard Visa Processing",
        "Economy Class Flights",
        "3-Star Quality Hotels",
        "Breakfast Included",
        "Shared Transport",
        "Group Guide",
        "Essential Ziyarat",
        "Group Support"
      ]
    },
    {
      name: "Umrah 4",
      price: "PKR 120,000",
      duration: "8 Days",
      hotel: "Budget Hotels",
      image: umrah4Image,
      features: [
        "Basic Visa Processing",
        "Economy Class Flights",
        "Budget Hotels",
        "Breakfast Only",
        "Bus Transport",
        "Basic Guide",
        "Essential Tours",
        "Standard Support"
      ]
    },
    {
      name: "Umrah 5",
      price: "PKR 100,000",
      duration: "7 Days",
      hotel: "Economy Hotels",
      image: umrah5Image,
      features: [
        "Standard Visa Processing",
        "Economy Class Flights",
        "Economy Hotels",
        "Breakfast Included",
        "Shared Transport",
        "Group Guide",
        "Essential Tours",
        "Basic Support"
      ]
    }
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      <Header />
      
      {/* Hero Section with Image Slider - Optimized for Viewport */}
      <section className="relative min-h-[calc(100vh-120px)] md:min-h-[calc(100vh-140px)]">
        {/* Slider Container */}
        <div className="absolute inset-0 overflow-hidden">
          {images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
        </div>

        {/* Slider Controls */}
        <div className="absolute inset-0 flex items-center justify-between z-10 px-4">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:text-primary transition-colors duration-300"
            onClick={goToPrev}
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:text-primary transition-colors duration-300"
            onClick={goToNext}
          >
            <ChevronRight className="h-8 w-8" />
          </Button>
        </div>

        {/* Hero Content */}
        <div className="relative container mx-auto px-4 min-h-screen flex items-center">
          <div className="text-white space-y-8 max-w-3xl">
            <div className="space-y-4">
              <Badge className="bg-primary text-primary-foreground px-6 py-2 text-lg">
                <Moon className="w-5 h-5 mr-2" />
                Year Round Umrah Packages
              </Badge>
              <h1 className="text-6xl lg:text-8xl font-black leading-tight">
                <span className="bg-gradient-to-r from-primary-glow via-accent to-primary bg-clip-text text-transparent">
                  UMRAH
                </span>
                <br />
                <span className="text-white">PACKAGES</span>
                <br />
                <span className="hero-text bg-gradient-to-r from-accent to-primary-glow bg-clip-text text-transparent">
                  2025
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-200 leading-relaxed">
                Perform the blessed Umrah with our specially designed packages. 
                Available throughout the year with flexible options for every budget.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-6">
              <Button variant="hero" size="lg" className="shadow-2xl">
                <Star className="w-5 h-5 mr-2" />
                Book Umrah Now
              </Button>
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-primary">
                <Calendar className="w-5 h-5 mr-2" />
                Check Availability
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-20 bg-gradient-to-b from-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-6xl font-bold text-foreground">
              Umrah <span className="text-primary">Packages</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose from our range of Umrah packages designed to suit different preferences and budgets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 max-w-7xl mx-auto">
            {packages.map((pkg, index) => (
              <Card 
                key={index} 
                className="relative overflow-hidden group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg hover:scale-105 bg-transparent"
                onClick={(e) => {
                  // Only open modal if clicking on the card itself, not on buttons
                  if (e.target === e.currentTarget || e.target.closest('.package-image-container')) {
                    handlePackageClick(pkg);
                  }
                }}
              >
                {index === 0 && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-accent to-primary text-white px-4 py-2 rounded-full text-sm font-bold z-20 shadow-lg">
                    Recommended
                  </div>
                )}
                
                {/* Package Image - Complete Picture - Larger Size */}
                <div className="relative aspect-[3/4] sm:aspect-[4/5] overflow-hidden rounded-lg package-image-container">
                  <img 
                    src={pkg.image} 
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Gradient Overlay for Better Text Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>
                  
                  {/* Package Name Overlay */}
                  <div className="absolute bottom-20 left-4 right-4">
                    <h3 className="text-white text-2xl font-bold drop-shadow-2xl mb-1">{pkg.name}</h3>
                    <div className="text-white/95 text-sm font-medium drop-shadow-lg">{pkg.hotel}</div>
                  </div>
                  
                  {/* Preview Button - Always Visible */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2 z-30">
                    <Button 
                      variant="golden" 
                      size="lg"
                      className="w-full font-bold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 z-30 relative"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        console.log('Preview button clicked for:', pkg.name);
                        handlePackageClick(pkg);
                      }}
                    >
                      <Star className="w-5 h-5 mr-2" />
                      Preview Package
                    </Button>
                    
                    {/* Book Now Button */}
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="w-full bg-white/25 backdrop-blur-md border-white/40 text-white hover:bg-white hover:text-primary shadow-lg font-semibold"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFormData(prev => ({ ...prev, package: pkg.name }));
                        document.getElementById('query-form')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      <Moon className="w-4 h-4 mr-2" />
                      Book Now
                    </Button>
                  </div>
                  
                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </Card>
            ))}
          </div>

        </div>
      </section>

      {/* Umrah Plus International Tour Section */}
      <section id="international-tour" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Umrah Plus <span className="text-primary">International Tour</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Combine your spiritual journey with an unforgettable international tour experience. 
              Visit multiple countries while performing Umrah.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Turkey + Umrah Package */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Turkey + Umrah</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Explore Istanbul's rich history and culture before your spiritual journey to Makkah and Madinah.
                </p>
                <div className="space-y-2 text-sm text-gray-500">
                  <div>• 3 Days Istanbul Tour</div>
                  <div>• 7 Days Umrah Package</div>
                  <div>• All Meals Included</div>
                  <div>• Professional Guide</div>
                </div>
              </CardContent>
            </Card>

            {/* Dubai + Umrah Package */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Dubai + Umrah</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Experience the modern marvels of Dubai before embarking on your sacred Umrah journey.
                </p>
                <div className="space-y-2 text-sm text-gray-500">
                  <div>• 4 Days Dubai Tour</div>
                  <div>• 8 Days Umrah Package</div>
                  <div>• Desert Safari</div>
                  <div>• Burj Khalifa Visit</div>
                </div>
              </CardContent>
            </Card>

            {/* Malaysia + Umrah Package */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Plane className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Malaysia + Umrah</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Discover Malaysia's beautiful landscapes and Islamic heritage before your Umrah pilgrimage.
                </p>
                <div className="space-y-2 text-sm text-gray-500">
                  <div>• 5 Days Malaysia Tour</div>
                  <div>• 6 Days Umrah Package</div>
                  <div>• Kuala Lumpur & Langkawi</div>
                  <div>• Cultural Experiences</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button variant="golden" size="lg">
              <Star className="w-5 h-5 mr-2" />
              View All International Tours
            </Button>
          </div>
        </div>
      </section>

      {/* Umrah FAQs Section */}
      <section id="faq" className="py-20 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Umrah <span className="text-primary">FAQs</span>
              </h2>
              <p className="text-xl text-gray-600">
                Find answers to commonly asked questions about Umrah packages and services.
              </p>
            </div>

            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">General Questions</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">What is included in Umrah packages?</h4>
                    <p className="text-gray-600 text-sm">Our Umrah packages include visa processing, round-trip flights, accommodation, meals, transportation, and guided tours to holy sites.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">How long does the Umrah journey take?</h4>
                    <p className="text-gray-600 text-sm">Umrah packages range from 7 to 15 days, depending on the package you choose. This includes travel time and stay in Makkah and Madinah.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Do I need a visa for Umrah?</h4>
                    <p className="text-gray-600 text-sm">Yes, you need a valid Umrah visa. We handle all visa processing and documentation requirements for you.</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Booking & Payment</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">How can I book an Umrah package?</h4>
                    <p className="text-gray-600 text-sm">You can book through our website, call us directly, or visit our office. We also offer online booking facilities.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">What payment methods do you accept?</h4>
                    <p className="text-gray-600 text-sm">We accept cash, bank transfers, credit cards, and installment plans for your convenience.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Can I cancel or modify my booking?</h4>
                    <p className="text-gray-600 text-sm">Yes, we offer flexible cancellation and modification policies. Please check our terms and conditions for details.</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Travel & Accommodation</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">What type of accommodation is provided?</h4>
                    <p className="text-gray-600 text-sm">We provide 3-star to 5-star hotels near Haram Sharif, depending on your chosen package.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Are meals included in the package?</h4>
                    <p className="text-gray-600 text-sm">Yes, most packages include breakfast and dinner. Some premium packages include all meals.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Is transportation provided?</h4>
                    <p className="text-gray-600 text-sm">Yes, we provide comfortable transportation for all activities including airport transfers and city tours.</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Umrah Query Form Section */}
      <section id="query-form" className="py-20 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Umrah <span className="text-primary">Query Form</span>
              </h2>
              <p className="text-xl text-gray-600">
                Have questions about our Umrah packages? Get in touch with us for personalized assistance.
              </p>
            </div>

            <Card className="p-8 shadow-2xl">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-semibold text-gray-700">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full"
                      placeholder="Enter your email address"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-semibold text-gray-700">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="package" className="text-sm font-semibold text-gray-700">
                      Package Interest
                    </Label>
                    <select
                      id="package"
                      name="package"
                      value={formData.package}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="">Select a package</option>
                      {packages.map((pkg, index) => (
                        <option key={index} value={pkg.name}>
                          {pkg.name} - {pkg.price}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-semibold text-gray-700">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full min-h-[120px]"
                    placeholder="Tell us about your requirements, preferred dates, or any specific questions..."
                  />
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    type="submit" 
                    variant="golden" 
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Inquiry
                  </Button>
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="lg"
                    className="w-full sm:w-auto"
                    onClick={() => window.open('tel:+923300499575')}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now
                  </Button>
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="lg"
                    className="w-full sm:w-auto"
                    onClick={() => window.open('mailto:info@aitravelspk.com')}
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Email Us
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-foreground">
                Why Choose Our <span className="text-primary">Umrah Packages?</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Experience the spiritual journey of Umrah with complete peace of mind. 
                Our comprehensive packages ensure comfort and convenience throughout your pilgrimage.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Plane className="w-6 h-6 text-primary" />
                  <div>
                    <h4 className="font-semibold">Direct Flights</h4>
                    <p className="text-sm text-muted-foreground">PIA & Saudi Airlines direct flights</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-6 h-6 text-primary" />
                  <div>
                    <h4 className="font-semibold">Premium Locations</h4>
                    <p className="text-sm text-muted-foreground">Hotels near Haram Sharif</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="w-6 h-6 text-primary" />
                  <div>
                    <h4 className="font-semibold">Complete Support</h4>
                    <p className="text-sm text-muted-foreground">24/7 assistance during your journey</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-6 h-6 text-primary" />
                  <div>
                    <h4 className="font-semibold">Expert Guides</h4>
                    <p className="text-sm text-muted-foreground">Experienced religious guides</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <Card className="p-6 bg-gradient-to-r from-primary/5 to-accent/5">
                <h3 className="text-2xl font-bold mb-4 text-center">Special Offers</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold">Group Discounts</h4>
                    <p className="text-sm text-muted-foreground">10% off for groups of 10+ people</p>
                  </div>
                  <div className="border-l-4 border-accent pl-4">
                    <h4 className="font-semibold">Early Bird</h4>
                    <p className="text-sm text-muted-foreground">Book 3 months early, save 15%</p>
                  </div>
                  <div className="border-l-4 border-primary-glow pl-4">
                    <h4 className="font-semibold">Family Package</h4>
                    <p className="text-sm text-muted-foreground">Special rates for families</p>
                  </div>
                </div>
                
                <Button variant="golden" className="w-full mt-6">
                  <Star className="w-4 h-4 mr-2" />
                  Get Special Offer
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Package Modal */}
      {isModalOpen && selectedPackage && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4"
          onClick={closeModal}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <div 
            className="bg-white rounded-lg sm:rounded-2xl max-w-7xl w-full h-full sm:h-[95vh] max-h-[95vh] overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 sm:top-4 sm:right-4 z-20 bg-white/90 hover:bg-white shadow-lg"
              onClick={closeModal}
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </Button>

            {/* Zoom Controls */}
            <div className="absolute top-2 left-2 sm:top-4 sm:left-4 z-20 flex flex-row sm:flex-col gap-1 sm:gap-2 bg-white/90 backdrop-blur-md rounded-lg p-1 sm:p-2 shadow-lg">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomIn}
                className="hover:bg-yellow-100 h-8 w-8 sm:h-10 sm:w-10"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomOut}
                className="hover:bg-yellow-100 h-8 w-8 sm:h-10 sm:w-10"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleResetZoom}
                className="hover:bg-yellow-100 h-8 w-8 sm:h-10 sm:w-10"
                title="Reset Zoom"
              >
                <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
              <div className="text-xs text-center text-gray-600 px-1 sm:px-2 py-1 border-t hidden sm:block">
                {Math.round(zoomLevel * 100)}%
              </div>
            </div>
            
            {/* Modal Content - Full Image with Zoom */}
            <div className="relative w-full h-full sm:h-[95vh] overflow-auto bg-gray-100">
              {/* Image Container with Zoom */}
              <div 
                className="absolute inset-0 flex items-center justify-center cursor-move min-h-full"
                onMouseDown={handleMouseDown}
                onTouchStart={(e) => {
                  if (zoomLevel > 1) {
                    setIsDragging(true);
                    const touch = e.touches[0];
                    setDragStart({ x: touch.clientX - imagePosition.x, y: touch.clientY - imagePosition.y });
                  }
                }}
                onTouchMove={(e) => {
                  if (isDragging && zoomLevel > 1) {
                    const touch = e.touches[0];
                    setImagePosition({
                      x: touch.clientX - dragStart.x,
                      y: touch.clientY - dragStart.y
                    });
                  }
                }}
                onTouchEnd={handleMouseUp}
                style={{
                  transform: `translate(${imagePosition.x}px, ${imagePosition.y}px) scale(${zoomLevel})`,
                  transition: isDragging ? 'none' : 'transform 0.3s ease-out',
                  minHeight: '100%',
                  padding: '1rem'
                }}
              >
                <img
                  src={selectedPackage.image}
                  alt={selectedPackage.name}
                  className="max-w-full max-h-full object-contain select-none"
                  draggable={false}
                  style={{
                    userSelect: 'none',
                    pointerEvents: 'none'
                  }}
                />
              </div>
              
              {/* Action Buttons - Responsive Overlay */}
              <div className="absolute bottom-2 sm:bottom-6 left-1/2 transform -translate-x-1/2 z-10 w-[calc(100%-2rem)] sm:w-auto">
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <Button 
                    variant="golden" 
                    size="lg" 
                    className="text-base sm:text-lg font-bold shadow-2xl w-full sm:w-auto"
                    onClick={() => {
                      setFormData(prev => ({ ...prev, package: selectedPackage.name }));
                      closeModal();
                      document.getElementById('query-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <Moon className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Book This Package
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="bg-white/90 backdrop-blur-md border-white text-gray-900 hover:bg-white shadow-2xl w-full sm:w-auto text-sm sm:text-base"
                    onClick={() => window.open('tel:+923300499575')}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="bg-white/90 backdrop-blur-md border-white text-gray-900 hover:bg-white shadow-2xl w-full sm:w-auto text-sm sm:text-base"
                    onClick={() => window.open('mailto:info@aitravelspk.com')}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Email
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <ChatBot />
    </div>
  );
};

export default Umrah;