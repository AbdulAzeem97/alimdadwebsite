import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Crown, Clock, Users, Shield, Star, CheckCircle, MapPin, Calendar, Plane } from "lucide-react";
import kaabaImage from "@/assets/kaaba-hajj.jpg";
import heromosque from "@/assets/hero-mosque.jpg";
import soldoutImage from "@/assets/soldout.jpg";
import { motion, AnimatePresence } from "framer-motion"; 
const Hajj = () => {
  // Word rotation for the hero heading
  const words = ["REGISTRATION ", "BOOKING", "NOW"];
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [kaabaImage, heromosque];
const [currentImage, setCurrentImage] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  }, 4000); // change every 4 seconds
  return () => clearInterval(interval);
}, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length);
    }, 2000); // 2-second interval
    return () => clearInterval(interval);
  }, []);

  const packages = [
    {
      name: "Premium Hajj Package",
      price: "PKR 850,000",
      duration: "45 Days",
      hotel: "5-Star Makkah & Madinah",
      distance: "Walking Distance to Haram",
      features: [
        "Visa Processing",
        "Round Trip Flights",
        "5-Star Accommodation",
        "All Meals Included",
        "Expert Guide",
        "Transport Services",
        "24/7 Support",
        "Hajj Training"
      ]
    },
    {
      name: "Deluxe Hajj Package",
      price: "PKR 650,000",
      duration: "40 Days",
      hotel: "4-Star Makkah & Madinah",
      distance: "5 Minutes to Haram",
      features: [
        "Visa Processing",
        "Round Trip Flights",
        "4-Star Accommodation",
        "Breakfast & Dinner",
        "Experienced Guide",
        "Transport Services",
        "Group Support",
        "Religious Guidance"
      ]
    },
    {
      name: "Standard Hajj Package",
      price: "PKR 450,000",
      duration: "35 Days",
      hotel: "3-Star Makkah & Madinah",
      distance: "15 Minutes to Haram",
      features: [
        "Visa Processing",
        "Round Trip Flights",
        "3-Star Accommodation",
        "Breakfast Included",
        "Group Guide",
        "Shuttle Service",
        "Basic Support",
        "Essential Training"
      ]
    }
  ];

  const requirements = [
    "One recent passport size color photograph (white background)",
    "Application form filled in with black ink pen or printed",
    "A non-refundable roundtrip ticket with confirmed reservations",
    "Proof of vaccination",
    "Original passport for scanning",
    "Four pictures 3x4 cm (light blue background)",
    "Blood Group",
    "Mobile number / Landline number",
    "Nominee name (in case of emergency during travelling, must be adult/relative)"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      <Header />
      
      {/* Hero Section - Optimized for Viewport */}
      <section className="relative min-h-[calc(100vh-120px)] md:min-h-[calc(100vh-140px)] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${kaabaImage})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
          </div>
        
        <div className="relative container mx-auto px-4 min-h-[calc(100vh-120px)] md:min-h-[calc(100vh-140px)] flex items-center">
          <div className="text-white space-y-8 max-w-3xl">
            <div className="space-y-4">
              <Badge className="bg-primary text-primary-foreground px-6 py-2 text-lg">
                <Crown className="w-5 h-5 mr-2" />
                Hajj 2026 Registration Open
              </Badge>
              <h1 className="text-6xl lg:text-8xl font-black leading-tight">
  <span className="bg-gradient-to-r from-primary-glow via-accent to-primary bg-clip-text text-transparent">
    HAJJ 2026
  </span>
  <br />
  <AnimatePresence mode="wait">
    <motion.span
      key={words[currentIndex]}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className="text-white inline-block"
    >
      {words[currentIndex]}
    </motion.span>
  </AnimatePresence>
  <br />
  <span className="hero-text bg-gradient-to-r from-accent to-primary-glow bg-clip-text text-transparent">
    2026
  </span>
</h1>

              <p className="text-xl lg:text-2xl text-gray-200 leading-relaxed">
                Embark on the sacred journey of a lifetime with our comprehensive Hajj packages. 
                Experience spirituality, comfort, and peace of mind with AL IMDAD TRAVELS.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-6">
              <Button variant="hero" size="lg" className="shadow-2xl">
                <Crown className="w-5 h-5 mr-2" />
                Register Now
              </Button>
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-primary">
                <Calendar className="w-5 h-5 mr-2" />
                View Packages
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section - Sold Out */}
      <section className="py-20 bg-gradient-to-b from-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl lg:text-6xl font-bold text-foreground">
              Hajj <span className="text-primary">Packages 2026</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our comprehensive Hajj packages for 2026 are being prepared with great care. 
              Stay tuned for exciting packages designed to provide comfort, convenience, and spiritual fulfillment.
            </p>
          </div>

          {/* Sold Out Image */}
          <div className="max-w-2xl mx-auto">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img 
                src={soldoutImage} 
                alt="Hajj 2026 Sold Out"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hajj Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Hajj <span className="text-primary">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Perform Hajj with a sense of luxury, ease and comfort
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Pre-Hajj Meet up */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Pre-Hajj Meet up</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Get to know each other and held a meeting with all the Hajjis
                </p>
              </CardContent>
            </Card>

            {/* Meet & Assist */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Meet & Assist</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  A dedicated team to assist and guide
                </p>
              </CardContent>
            </Card>

            {/* Buffet Meals */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Buffet Meals</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Segregated full board buffet food
                </p>
              </CardContent>
            </Card>

            {/* 5 Star Accommodation */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">5 Star Accommodation</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Get a comfort living 5 star hotel facility
                </p>
              </CardContent>
            </Card>

            {/* Visa Acquisition */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Visa Acquisition</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We facilitate with visa documentation and services
                </p>
              </CardContent>
            </Card>

            {/* Luxury Transportation */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Plane className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Luxury Transportation</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We offer luxury busses and private vehicle
                </p>
              </CardContent>
            </Card>

            {/* Sofa Mattress in Mina */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Sofa Mattress in Mina</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Premium quality sofas and mattress
                </p>
              </CardContent>
            </Card>

            {/* Guide & Scholar */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Guide & Scholar</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  3 to 4 training sessions with renowned scholars
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-foreground">
                Hajj Requirements & <span className="text-primary">Documentation</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Ensure you have all necessary documents and requirements for a smooth Hajj journey. 
                Our team will guide you through every step of the preparation process.
              </p>
              
              <div className="grid gap-4">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{requirement}</span>
                  </div>
                ))}
              </div>
              
              <Button variant="hero" size="lg">
                <Shield className="w-5 h-5 mr-2" />
                Get Documentation Help
              </Button>
            </div>
            
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-center">Why Choose AL IMDAD?</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Users className="w-6 h-6 text-primary" />
                    <span>20+ Years of Experience</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Shield className="w-6 h-6 text-primary" />
                    <span>Government Authorized</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Star className="w-6 h-6 text-primary" />
                    <span>20K+ Satisfied Pilgrims</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Crown className="w-6 h-6 text-primary" />
                    <span>Premium Services</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Plane className="w-6 h-6 text-primary" />
                    <span>Direct Flights</span>
                  </div>
                </div>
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

export default Hajj;
