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
  MessageCircle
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
      percentage: "40%",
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
      percentage: "40%",
      price: "From PKR 85,000",
      highlight: true
    },
    {
      icon: Plane,
      title: "Flight Tickets",
      description: "Best domestic and international flight deals with trusted airlines",
      features: ["Best prices", "Multiple airlines", "Flexible booking", "24/7 support"],
      color: "gray",
      percentage: "10%",
      price: "Best Deals"
    },
    {
      icon: GraduationCap,
      title: "Student Visa",
      description: "Complete student visa assistance for international education",
      features: ["Document guidance", "Application support", "Interview prep", "Fast processing"],
      color: "yellow",
      percentage: "5%",
      price: "From PKR 25,000"
    },
    {
      icon: MapPin,
      title: "Tours & Travel",
      description: "Amazing tour packages to Malaysia, Singapore, Thailand and more",
      features: ["Malaysia tours", "Singapore packages", "Thailand trips", "Custom itineraries"],
      color: "amber",
      percentage: "5%",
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
            AL IMDAD TRAVELS offers comprehensive travel services with 
            <span className="font-semibold text-yellow-600"> 80% focus on Hajj & Umrah</span>, 
            and additional services for all your travel needs.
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
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${
                    service.color === 'gray' ? 'from-yellow-600 to-amber-700 border border-yellow-500/20' : 
                    `from-${service.color}-500 to-${service.color}-600`
                  } flex items-center justify-center shadow-lg`}>
                    <service.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xl md:text-2xl font-bold text-yellow-600">{service.percentage}</div>
                    <div className="text-xs text-yellow-600">Focus</div>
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
                    <h4 className="font-bold text-gray-900 mb-2">15+ Years Experience</h4>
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
                <h4 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start Your Journey?</h4>
                <p className="mb-8 text-yellow-100 text-lg">Contact us today for personalized consultation and get the best deals</p>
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
                  <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm border border-white/20">
                    <div className="grid grid-cols-1 gap-4 text-base text-yellow-100">
                      <div className="flex items-center justify-center hover:text-white transition-colors">
                        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                          <Phone className="w-4 h-4 text-yellow-300" />
                        </div>
                        <span className="font-medium">+92 333 0221141</span>
                      </div>
                      <div className="flex items-center justify-center hover:text-white transition-colors">
                        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                          <MessageCircle className="w-4 h-4 text-yellow-300" />
                        </div>
                        <span className="font-medium">+92 333 022 1141</span>
                      </div>
                      <div className="flex items-center justify-center hover:text-white transition-colors">
                        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                          <Mail className="w-4 h-4 text-yellow-300" />
                        </div>
                        <span className="font-medium">info@alimdadtravels.com</span>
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