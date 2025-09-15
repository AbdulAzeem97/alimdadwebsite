import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Compass, 
  Plane, 
  GraduationCap, 
  MapPin, 
  Star,
  Clock,
  Shield,
  Heart,
  Users,
  Award,
  CheckCircle,
  Phone,
  Mail,
  MessageCircle,
  Globe
} from "lucide-react";
import kaabaHajj from "@/assets/kaaba-hajj.jpg";
import medinaMosque from "@/assets/medina-mosque.jpg";

const ServicesSection = () => {
  const services = [
    {
      icon: Compass,
      title: "Hajj Packages",
      description: "Complete Hajj packages with accommodation, transportation, and guided tours",
      image: kaabaHajj,
      features: ["5-star hotels", "Expert guides", "Group support", "Complete arrangements"],
      color: "yellow",
      price: "From PKR 450,000",
      highlight: true
    },
    {
      icon: Heart,
      title: "Umrah Packages",
      description: "Year-round Umrah packages with flexible durations and premium services",
      image: medinaMosque,
      features: ["Flexible dates", "Premium hotels", "Transportation", "Spiritual guidance"],
      color: "amber",
      price: "From PKR 85,000",
      highlight: true
    },
    {
      icon: Plane,
      title: "Flight Tickets",
      description: "Best domestic and international flight deals with trusted airlines",
      features: ["Best prices", "Multiple airlines", "Flexible booking", "24/7 support"],
      color: "gray",
      price: "Best Deals"
    },
    {
      icon: GraduationCap,
      title: "Student Visa",
      description: "Complete student visa assistance for international education",
      features: ["Document guidance", "Application support", "Interview prep", "Fast processing"],
      color: "yellow",
      price: "From PKR 25,000"
    },
    {
      icon: MapPin,
      title: "Tours & Travel",
      description: "Amazing tour packages to Malaysia, Singapore, Thailand and more",
      features: ["Malaysia tours", "Singapore packages", "Thailand trips", "Custom itineraries"],
      color: "amber",
      price: "From PKR 75,000"
    }
  ];

  const handleServiceClick = (serviceTitle: string) => {
    if (serviceTitle.includes('Hajj')) {
      window.location.href = '/hajj';
    } else if (serviceTitle.includes('Umrah')) {
      window.location.href = '/umrah';
    } else if (serviceTitle.includes('Flight')) {
      window.location.href = '/tickets';
    } else if (serviceTitle.includes('Student')) {
      window.location.href = '/student-visa';
    } else if (serviceTitle.includes('Tours')) {
      window.location.href = '/tours';
    }
  };

  const handleContactClick = () => {
    window.location.href = '/contact';
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-yellow-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-block bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-8 py-3 rounded-full text-sm font-bold mb-6 shadow-lg">
            Our Services
          </div>
          
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Things To Make An Enriching And Memorable
            </h2>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent leading-tight">
              Travel Experience
            </h3>
          </div>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            AL IMDAD TRAVELS offers comprehensive travel services for all your travel needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className={`service-card group relative overflow-hidden border-0 cursor-pointer ${
                service.highlight ? 'ring-2 ring-yellow-400' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => handleServiceClick(service.title)}
            >
              {service.image && (
                <div className="absolute top-0 right-0 w-20 h-20 md:w-24 md:h-24 rounded-bl-3xl overflow-hidden opacity-20 group-hover:opacity-40 transition-opacity">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              
              <CardHeader className="relative">
                <div className="flex items-center justify-center mb-4">
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${
                    service.color === 'gray' ? 'from-yellow-600 to-amber-700 border border-yellow-500/20' : 
                    `from-${service.color}-500 to-${service.color}-600`
                  } flex items-center justify-center shadow-lg`}>
                    <service.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                  </div>
                </div>
                <CardTitle className="text-xl md:text-2xl group-hover:text-yellow-600 transition-colors">
                  {service.title}
                </CardTitle>
                <div className="text-sm text-yellow-600 font-semibold mt-2">
                  {service.price}
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-gray-600 mb-4 text-sm md:text-base">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-yellow-500 mr-2 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  variant={service.highlight ? "golden" : "outlineGolden"} 
                  className="w-full"
                  size="sm"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-2xl p-6 md:p-8 lg:p-12 shadow-xl border border-yellow-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Why Choose <span className="text-yellow-600">AL IMDAD TRAVELS</span>?
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">20+ Years Experience</h4>
                    <p className="text-gray-600">Trusted expertise in Hajj, Umrah, and travel services with thousands of satisfied customers</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-amber-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg border border-yellow-500/20">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Reliable & Trustworthy</h4>
                    <p className="text-gray-600">100% satisfaction guarantee with transparent pricing and government authorized services</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Personalized Service</h4>
                    <p className="text-gray-600">Dedicated support team for all your travel needs with 24/7 assistance</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Expert Team</h4>
                    <p className="text-gray-600">Multilingual guides and experienced travel consultants for seamless journeys</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-gradient-to-br from-yellow-500 to-amber-500 p-8 md:p-10 rounded-2xl text-white shadow-2xl border border-yellow-400/20">
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg border border-white/30">
                  <Award className="w-10 h-10 text-white" />
                </div>
                <div className="inline-block bg-gradient-to-r from-yellow-300/30 to-orange-400/30 px-6 py-2 rounded-full text-sm font-bold mb-4 border border-yellow-400/50 shadow-lg">
                  Special Offer
                </div>
                <h4 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start Your Memorable Journey?</h4>
                <p className="mb-8 text-yellow-100 text-lg">Contact us today and get exclusive early bird discounts for Hajj, Umrah, and all our travel services.</p>
                <div className="space-y-6">
                  <Button 
                    variant="white" 
                    size="lg" 
                    className="w-full shadow-lg hover:shadow-xl transition-all duration-300"
                    onClick={handleContactClick}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Get Free Consultation
                  </Button>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Call Us Now */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        <Phone className="w-5 h-5 text-yellow-300" />
                      </div>
                      <h5 className="text-sm font-bold text-white mb-1">Call Us Now</h5>
                      <p className="text-yellow-100 mb-3 font-medium text-xs">+92 330 0499575</p>
                      <a 
                        href="tel:+923300499575"
                        className="inline-flex items-center justify-center px-4 py-2 bg-white text-yellow-600 rounded-lg text-xs font-semibold hover:bg-yellow-50 transition-colors transform hover:scale-105 shadow-lg"
                      >
                        Call Now
                      </a>
                    </div>
                  </div>

                  {/* Email Us */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        <Mail className="w-5 h-5 text-yellow-300" />
                      </div>
                      <h5 className="text-sm font-bold text-white mb-1">Email Us</h5>
                      <p className="text-yellow-100 mb-3 font-medium text-xs">info@aitravels.com</p>
                      <a 
                        href="mailto:info@aitravels.com"
                        className="inline-flex items-center justify-center px-4 py-2 bg-white text-yellow-600 rounded-lg text-xs font-semibold hover:bg-yellow-50 transition-colors transform hover:scale-105 shadow-lg"
                      >
                        Send Email
                      </a>
                    </div>
                  </div>

                  {/* Visit Our Office */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        <MapPin className="w-5 h-5 text-yellow-300" />
                      </div>
                      <h5 className="text-sm font-bold text-white mb-1">Visit Our Office</h5>
                      <p className="text-yellow-100 mb-3 font-medium text-xs">Karachi, Pakistan</p>
                      <a 
                        href="https://www.google.com/maps/dir/?api=1&destination=Karachi%2C+Pakistan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-4 py-2 bg-white text-yellow-600 rounded-lg text-xs font-semibold hover:bg-yellow-50 transition-colors transform hover:scale-105 shadow-lg"
                      >
                        Get Directions
                      </a>
                    </div>
                  </div>
                </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;