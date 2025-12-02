import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Send, 
  CheckCircle,
  Facebook,
  Instagram,
  Youtube,
  Globe,
  Users,
  Award
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    preferredContact: 'phone'
  });

  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Using PHP backend for email delivery
      const response = await fetch('https://www.aitravels.com/backend/contact-handler.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          preferredContact: formData.preferredContact,
          message: formData.message,
        }),
      });

      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('Non-JSON response received:', text.substring(0, 200));
        throw new Error('Server returned an error. Please check if the backend is properly configured.');
      }

      const result = await response.json();

      if (result.success) {
        toast({
          title: "Message Sent Successfully! 🎉",
          description: result.message,
        });

        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          message: '',
          preferredContact: 'phone'
        });
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = error instanceof Error 
        ? error.message 
        : "Failed to send message. Please check your connection and try again, or contact us directly via phone/WhatsApp.";
      toast({
        title: "Error Sending Message",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'm interested in your travel services. Can you please provide more information?");
    window.open(`https://wa.me/923330221141?text=${message}`, '_blank');
  };

  const handleCallClick = () => {
    window.open('tel:+9221111800600', '_self');
  };

  const handleEmailClick = () => {
    window.open('mailto:info@aitravelspk.com', '_self');
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Number",
      value: "+92 333 0221141",
      action: handleCallClick,
      color: "yellow"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "+92 333 022 1141",
      action: handleWhatsAppClick,
      color: "amber"
    },
    {
      icon: Mail,
      title: "Email Address",
      value: "info@aitravelspk.com",
      action: handleEmailClick,
      color: "gray"
    },
    {
      icon: MapPin,
      title: "Office Address",
      value: "Karachi, Pakistan",
      action: null,
      color: "orange"
    },
    {
      icon: Clock,
      title: "Business Hours",
      value: "Mon - Sat: 9:00 AM - 7:00 PM",
      action: null,
      color: "indigo"
    }
  ];

  const socialLinks = [
    {
      icon: Facebook,
      name: "Facebook",
      url: "https://www.facebook.com/AlImdadTravels/",
      color: "blue"
    },
    {
      icon: Instagram,
      name: "Instagram",
      url: "https://www.instagram.com/alimdadtravels/?next=%2F",
      color: "pink"
    },
    {
      icon: Youtube,
      name: "YouTube",
      url: "https://www.youtube.com/@ALIMDADTRAVELSPVTLTD",
      color: "red"
    },
    {
      icon: MessageCircle,
      name: "TikTok",
      url: "https://www.tiktok.com/@alimdadtravelspvtltd",
      color: "black"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      <Header />
      
      {/* Hero Section - Optimized for Viewport */}
      <section className="relative py-8 md:py-12 bg-gradient-to-br from-yellow-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-6 py-2 rounded-full text-sm font-bold mb-4">
              Contact Us
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Get in <span className="text-yellow-600">Touch</span> With Us
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to start your spiritual journey? Contact our expert team for personalized assistance and the best travel deals.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 bg-gradient-to-br ${
                    info.color === 'gray' ? 'from-gray-800 to-black border border-yellow-500/20' : 
                    `from-${info.color}-500 to-${info.color}-600`
                  } rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <info.icon className={`w-6 h-6 ${info.color === 'gray' ? 'text-yellow-400' : 'text-white'}`} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{info.title}</h3>
                  <p className="text-gray-600 mb-4">{info.value}</p>
                  {info.action && (
                    <Button 
                      variant="outlineGolden" 
                      size="sm"
                      onClick={info.action}
                      className="w-full"
                    >
                      Contact Now
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-center">
                <CardTitle className="text-2xl font-bold">Send Us a Message</CardTitle>
                <p className="text-yellow-100">We'll get back to you within 24 hours</p>
              </CardHeader>
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="text-gray-700 font-semibold">Full Name *</Label>
                      <Input 
                        id="name"
                        type="text" 
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                        className="form-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-gray-700 font-semibold">Email Address *</Label>
                      <Input 
                        id="email"
                        type="email" 
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                        className="form-input"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone" className="text-gray-700 font-semibold">Phone Number *</Label>
                      <Input 
                        id="phone"
                        type="tel" 
                        placeholder="+92 XXX XXX XXXX"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        required
                        className="form-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="service" className="text-gray-700 font-semibold">Service Interest</Label>
                      <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                        <SelectTrigger className="form-input">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hajj">Hajj Packages</SelectItem>
                          <SelectItem value="umrah">Umrah Packages</SelectItem>
                          <SelectItem value="flights">Flight Tickets</SelectItem>
                          <SelectItem value="visa">Visa Services</SelectItem>
                          <SelectItem value="tours">Tour Packages</SelectItem>
                          <SelectItem value="other">Other Services</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="preferredContact" className="text-gray-700 font-semibold">Preferred Contact Method</Label>
                    <Select value={formData.preferredContact} onValueChange={(value) => handleInputChange('preferredContact', value)}>
                      <SelectTrigger className="form-input">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="phone">Phone Call</SelectItem>
                        <SelectItem value="whatsapp">WhatsApp</SelectItem>
                        <SelectItem value="email">Email</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-gray-700 font-semibold">Message *</Label>
                    <Textarea 
                      id="message"
                      placeholder="Tell us about your travel plans and requirements..."
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      required
                      className="form-input min-h-[120px]"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    variant="golden" 
                    size="lg" 
                    className="w-full"
                    loading={loading}
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Details & Social */}
            <div className="space-y-8">
              {/* Quick Contact */}
              <Card className="border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-yellow-500 to-amber-500 text-yellow-900 text-center">
                  <CardTitle className="text-2xl font-bold">Quick Contact</CardTitle>
                  <p className="text-yellow-800">Get instant assistance</p>
                </CardHeader>
                <CardContent className="p-6 md:p-8">
                  <div className="space-y-4">
                    <Button 
                      variant="outlineGolden" 
                      size="lg"
                      onClick={handleWhatsAppClick}
                      className="w-full"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      WhatsApp Chat
                    </Button>
                    <Button 
                      variant="outlineGolden" 
                      size="lg"
                      onClick={handleCallClick}
                      className="w-full"
                    >
                      <Phone className="w-5 h-5 mr-2" />
                      Call Now
                    </Button>
                    <Button 
                      variant="outlineGolden" 
                      size="lg"
                      onClick={handleEmailClick}
                      className="w-full"
                    >
                      <Mail className="w-5 h-5 mr-2" />
                      Send Email
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-gray-800 to-black text-yellow-400 text-center">
                  <CardTitle className="text-2xl font-bold">Follow Us</CardTitle>
                  <p className="text-yellow-200">Stay updated with our latest offers</p>
                </CardHeader>
                <CardContent className="p-6 md:p-8">
                  <div className="grid grid-cols-2 gap-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
                      >
                        <social.icon className={`w-6 h-6 text-${social.color}-600 group-hover:scale-110 transition-transform`} />
                        <span className="ml-2 font-semibold text-gray-700">{social.name}</span>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Why Choose Us */}
              <Card className="border-0 shadow-xl">
                <CardContent className="p-6 md:p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Why Choose AL IMDAD?</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Award className="w-5 h-5 text-yellow-500" />
                      <span className="text-gray-700">20+ Years Experience</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-yellow-500" />
                      <span className="text-gray-700">10,000+ Happy Customers</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-yellow-500" />
                      <span className="text-gray-700">Government Authorized</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Globe className="w-5 h-5 text-yellow-500" />
                      <span className="text-gray-700">Worldwide Services</span>
                    </div>
                  </div>
                </CardContent>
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

export default Contact;