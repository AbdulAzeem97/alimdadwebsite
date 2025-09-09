import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Crown, 
  Users, 
  Award, 
  Shield, 
  Star, 
  CheckCircle, 
  MapPin, 
  Phone, 
  Mail,
  Globe,
  Heart,
  Clock,
  TrendingUp,
  Target,
  Eye,
  Handshake
} from "lucide-react";

const About = () => {
  const stats = [
    { number: "15+", label: "Years Experience", icon: Clock },
    { number: "10,000+", label: "Happy Pilgrims", icon: Users },
    { number: "100%", label: "Satisfaction Rate", icon: Heart },
    { number: "50+", label: "Destinations", icon: Globe }
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust & Reliability",
      description: "Building lasting relationships through transparent and honest services"
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Every decision we make is centered around our customers' needs"
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Striving for excellence in every aspect of our services"
    },
    {
      icon: Handshake,
      title: "Integrity",
      description: "Maintaining the highest standards of ethical business practices"
    }
  ];

  const services = [
    {
      title: "Hajj Services",
      description: "Complete Hajj packages with expert guidance and premium accommodations",
      features: ["Government authorized", "Expert guides", "Premium hotels", "Complete arrangements"]
    },
    {
      title: "Umrah Services",
      description: "Year-round Umrah packages with flexible durations and personalized care",
      features: ["Flexible dates", "Multiple packages", "Spiritual guidance", "24/7 support"]
    },
    {
      title: "Travel Services",
      description: "Comprehensive travel solutions including flights, tours, and visa assistance",
      features: ["Best prices", "Multiple airlines", "Visa assistance", "Worldwide tours"]
    }
  ];

  const team = [
    {
      name: "Ahmed Khan",
      position: "Founder & CEO",
      experience: "20+ Years",
      expertise: "Hajj & Umrah Specialist"
    },
    {
      name: "Fatima Ali",
      position: "Operations Director",
      experience: "15+ Years",
      expertise: "Travel Operations"
    },
    {
      name: "Muhammad Hassan",
      position: "Customer Relations",
      experience: "12+ Years",
      expertise: "Customer Service"
    },
    {
      name: "Aisha Rahman",
      position: "Visa Specialist",
      experience: "10+ Years",
      expertise: "Visa Services"
    }
  ];

  const handleContactClick = () => {
    window.location.href = '/contact';
  };

  const handleServicesClick = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      <Header />
      
      {/* Hero Section - Optimized for Viewport */}
      <section className="relative py-8 md:py-12 bg-gradient-to-br from-yellow-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-6 py-2 rounded-full text-sm font-bold mb-4">
              About Us
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Your Trusted <span className="text-yellow-600">Travel Partner</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              AL IMDAD TRAVELS has been serving pilgrims and travelers for over 15 years, 
              providing exceptional Hajj, Umrah, and travel services with dedication and expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-yellow-600 mb-2">{stat.number}</div>
                    <div className="text-gray-600 font-medium">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-gradient-to-b from-white to-yellow-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our <span className="text-yellow-600">Story</span>
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 2009, AL IMDAD TRAVELS began with a simple mission: to make spiritual journeys 
                  accessible and comfortable for every Muslim family. What started as a small travel agency 
                  has grown into one of Pakistan's most trusted names in Hajj and Umrah services.
                </p>
                <p>
                  Over the past 15+ years, we have successfully served over 10,000 pilgrims, helping them 
                  fulfill their religious obligations with peace of mind. Our commitment to excellence, 
                  attention to detail, and personalized service has earned us the trust of families across Pakistan.
                </p>
                <p>
                  Today, we continue to expand our services while maintaining the same dedication to quality 
                  and customer satisfaction that has been our hallmark since day one.
                </p>
              </div>
              <div className="mt-8">
                <Button variant="golden" size="lg" onClick={handleContactClick}>
                  <Phone className="w-5 h-5 mr-2" />
                  Get in Touch
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-500 to-amber-500 p-8 rounded-2xl text-white shadow-2xl">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-center">Why Choose AL IMDAD?</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-300" />
                    <span>Government Authorized Agency</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-300" />
                    <span>15+ Years of Experience</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-300" />
                    <span>10,000+ Satisfied Customers</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-300" />
                    <span>24/7 Customer Support</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-300" />
                    <span>Premium Accommodations</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-yellow-600">Values</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and ensure we provide the best service to our customers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-gradient-to-b from-yellow-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-yellow-600">Services</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive travel solutions designed to meet all your spiritual and leisure travel needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-center">
                  <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-yellow-500 mr-2 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outlineGolden" size="lg" onClick={handleServicesClick}>
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-yellow-600">Team</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet the experienced professionals dedicated to making your journey memorable and comfortable.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-yellow-600 font-semibold mb-2">{member.position}</p>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p><strong>Experience:</strong> {member.experience}</p>
                    <p><strong>Expertise:</strong> {member.expertise}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gradient-to-b from-white to-yellow-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-yellow-500 to-amber-500 text-black text-center">
                <CardTitle className="text-2xl font-bold">Our Mission</CardTitle>
              </CardHeader>
              <CardContent className="p-6 md:p-8">
                <div className="text-center">
                  <Target className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                  <p className="text-gray-600 text-lg">
                    To provide exceptional Hajj and Umrah services that enable Muslims to fulfill their 
                    religious obligations with comfort, dignity, and peace of mind, while maintaining 
                    the highest standards of service quality and customer satisfaction.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-gray-800 to-black text-yellow-400 text-center">
                <CardTitle className="text-2xl font-bold">Our Vision</CardTitle>
              </CardHeader>
              <CardContent className="p-6 md:p-8">
                <div className="text-center">
                  <Eye className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                  <p className="text-gray-600 text-lg">
                    To become the most trusted and preferred travel partner for spiritual journeys, 
                    recognized for our commitment to excellence, innovation, and customer-centric approach 
                    in the travel industry.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-500 to-amber-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-yellow-100 mb-8 max-w-2xl mx-auto">
            Contact our expert team today and let us help you plan the perfect spiritual journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="white" size="lg" onClick={handleContactClick}>
              <Phone className="w-5 h-5 mr-2" />
              Contact Us
            </Button>
            <Button variant="outlineGolden" size="lg" onClick={handleServicesClick} className="text-white border-white hover:bg-white hover:text-yellow-600">
              <Globe className="w-5 h-5 mr-2" />
              View Services
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default About;