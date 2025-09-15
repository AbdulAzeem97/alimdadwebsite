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
import { Star, Clock, Users, Shield, CheckCircle, MapPin, Calendar, Plane, Moon, ChevronLeft, ChevronRight, X, Phone, Mail, Send } from "lucide-react";

// Import your high-quality images
import makkahImage from "@/assets/hero-mosque.jpg";
import medinaImage from "@/assets/medina-mosque.jpg";
import sliderImage3 from "@/assets/kaaba-hajj.jpg";

// Import Umrah package images
import umraBudgetImage from "@/assets/umrabudget.jpg";
import umraCrownImage from "@/assets/umracrown.jpg";
import umraSilverImage from "@/assets/umrasilver.jpg";
import umraEconomyImage from "@/assets/umraeconomy.jpg";
import umraStandardImage from "@/assets/umrastandard.jpg";

const Umrah = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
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
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPackage(null);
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
      name: "Crown Package",
      price: "PKR 220,000",
      duration: "15 Days",
      hotel: "5-Star Luxury Hotels",
      image: umraCrownImage,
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
      name: "Standard Package",
      price: "PKR 180,000",
      duration: "12 Days",
      hotel: "4-Star Premium Hotels",
      image: umraStandardImage,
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
      name: "Silver Package",
      price: "PKR 150,000",
      duration: "10 Days",
      hotel: "3-Star Quality Hotels",
      image: umraSilverImage,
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
      name: "Economy Package",
      price: "PKR 120,000",
      duration: "8 Days",
      hotel: "Budget Hotels",
      image: umraEconomyImage,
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
      name: "Budget Package",
      price: "PKR 95,000",
      duration: "7 Days",
      hotel: "Economy Hotels",
      image: umraBudgetImage,
      features: [
        "Basic Visa Processing",
        "Economy Class Flights",
        "Economy Hotels",
        "No Meals Included",
        "Public Transport",
        "Basic Guide",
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {packages.map((pkg, index) => (
              <Card 
                key={index} 
                className="relative overflow-hidden group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg hover:scale-105 bg-transparent cursor-pointer"
                onClick={() => handlePackageClick(pkg)}
              >
                {index === 0 && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-accent to-primary text-white px-4 py-2 rounded-full text-sm font-bold z-20 shadow-lg">
                    Recommended
                  </div>
                )}
                
                {/* Package Image - Complete Picture */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                  <img 
                    src={pkg.image} 
                    alt={pkg.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Gradient Overlay for Better Text Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  
                  {/* Package Name Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white text-2xl font-bold drop-shadow-2xl mb-1">{pkg.name}</h3>
                    <div className="text-white/95 text-sm font-medium drop-shadow-lg">{pkg.hotel}</div>
                  </div>
                  
                  {/* Book Now Button Overlay - Enhanced Hover Effect */}
                  <div className="absolute bottom-4 right-4">
                    <Button 
                      variant={index === 0 ? "golden" : "outline"} 
                      size="sm"
                      className="bg-white/25 backdrop-blur-md border-white/40 text-white hover:bg-white hover:text-primary shadow-lg font-semibold group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-300"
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
                    onClick={() => window.open('mailto:info@aitravels.com')}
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
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              {/* Close Button */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white"
                onClick={closeModal}
              >
                <X className="w-6 h-6" />
              </Button>
              
              {/* Modal Content - Full Image Only */}
              <div className="relative">
                {/* Full Image */}
                <img
                  src={selectedPackage.image}
                  alt={selectedPackage.name}
                  className="w-full h-auto max-h-[80vh] object-contain rounded-2xl"
                />
                
                {/* Overlay Information */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent rounded-2xl"></div>
                
                {/* Package Info Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="space-y-4">
                    {/* Package Name */}
                    <h3 className="text-white text-4xl font-bold drop-shadow-2xl">
                      {selectedPackage.name}
                    </h3>
                    
                    {/* Duration Only */}
                    <div className="flex justify-start">
                      <Badge className="bg-primary text-primary-foreground px-4 py-2 text-xl font-bold">
                        {selectedPackage.duration}
                      </Badge>
                    </div>
                    
                    {/* Package Features */}
                    <div className="space-y-2">
                      <h4 className="text-white text-xl font-semibold drop-shadow-2xl">Package Features:</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {selectedPackage.features.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 drop-shadow-lg" />
                            <span className="text-white text-sm font-medium drop-shadow-lg">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="space-y-3 pt-4">
                      <Button 
                        variant="golden" 
                        size="lg" 
                        className="w-full text-lg font-bold"
                        onClick={() => {
                          setFormData(prev => ({ ...prev, package: selectedPackage.name }));
                          closeModal();
                        // Scroll to form section
                        document.getElementById('query-form')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        <Moon className="w-5 h-5 mr-2" />
                        Book This Package
                      </Button>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <Button 
                          variant="outline" 
                          size="lg"
                          className="bg-white/20 backdrop-blur-md border-white/40 text-white hover:bg-white hover:text-primary"
                          onClick={() => window.open('tel:+923300499575')}
                        >
                          <Phone className="w-4 h-4 mr-2" />
                          Call Now
                        </Button>
                        <Button 
                          variant="outline" 
                          size="lg"
                          className="bg-white/20 backdrop-blur-md border-white/40 text-white hover:bg-white hover:text-primary"
                          onClick={() => window.open('mailto:info@aitravels.com')}
                        >
                          <Mail className="w-4 h-4 mr-2" />
                          Email
                        </Button>
                      </div>
                    </div>
                  </div>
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