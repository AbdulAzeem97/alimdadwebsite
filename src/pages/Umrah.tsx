import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Users, Shield, CheckCircle, MapPin, Calendar, Plane, Moon, ChevronLeft, ChevronRight } from "lucide-react";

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
      <section className="py-20 bg-gradient-to-b from-background to-accent/5">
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
              <Card key={index} className="relative overflow-hidden group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg hover:scale-105 bg-transparent">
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
                  
                  {/* Book Now Button Overlay */}
                  <div className="absolute bottom-4 right-4">
                    <Button 
                      variant={index === 0 ? "golden" : "outline"} 
                      size="sm"
                      className="bg-white/25 backdrop-blur-md border-white/40 text-white hover:bg-white hover:text-primary shadow-lg font-semibold"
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

      <Footer />
      <ChatBot />
    </div>
  );
};

export default Umrah;