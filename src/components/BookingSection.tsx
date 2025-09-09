import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Plane, Users, MapPin, Phone, Mail, Send, CheckCircle, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const BookingSection = () => {
  const [formData, setFormData] = useState({
    serviceType: '',
    from: '',
    to: '',
    departure: '',
    return: '',
    travelers: '1',
    tripType: 'roundtrip',
    package: '',
    duration: '',
    hotelCategory: '',
    destination: '',
    travelDate: '',
    hajjYear: '',
    departureCity: ''
  });

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('hajj');
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent, serviceType: string) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setLoading(false);
    
    toast({
      title: "Booking Request Submitted! 🎉",
      description: `Your ${serviceType} request has been received. Our team will contact you within 24 hours with the best options and pricing.`,
    });

    // Reset form
    setFormData({
      serviceType: '',
      from: '',
      to: '',
      departure: '',
      return: '',
      travelers: '1',
      tripType: 'roundtrip',
      package: '',
      duration: '',
      hotelCategory: '',
      destination: '',
      travelDate: '',
      hajjYear: '',
      departureCity: ''
    });
  };

  const handleContactClick = () => {
    window.location.href = '/contact';
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'm interested in your travel services. Can you please provide more information?");
    window.open(`https://wa.me/923330221141?text=${message}`, '_blank');
  };

  return (
    <section id="booking" className="py-16 md:py-20 bg-gradient-to-b from-yellow-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-yellow-500 to-amber-500 text-white px-6 py-2 rounded-full text-sm font-bold mb-4">
            Book Your Journey
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Find the Best Deals for Your <span className="text-yellow-600">Spiritual Journey</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get personalized quotes and expert guidance for Hajj, Umrah, flights, and tours
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="bg-white shadow-2xl border-0 overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-center py-8">
              <CardTitle className="text-2xl md:text-3xl font-bold">Search & Book</CardTitle>
              <p className="text-yellow-100 mt-2">Choose your service and get instant quotes</p>
            </CardHeader>
            <CardContent className="p-6 md:p-8">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8 bg-gray-100 p-1 rounded-xl">
                  <TabsTrigger 
                    value="hajj" 
                    className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-amber-500 data-[state=active]:text-white rounded-lg transition-all duration-300"
                  >
                    <Calendar className="w-4 h-4" />
                    <span className="hidden sm:inline">Hajj</span>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="umrah" 
                    className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-amber-500 data-[state=active]:text-white rounded-lg transition-all duration-300"
                  >
                    <Calendar className="w-4 h-4" />
                    <span className="hidden sm:inline">Umrah</span>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="flights" 
                    className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-amber-500 data-[state=active]:text-white rounded-lg transition-all duration-300"
                  >
                    <Plane className="w-4 h-4" />
                    <span className="hidden sm:inline">Flights</span>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="tours" 
                    className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-amber-500 data-[state=active]:text-white rounded-lg transition-all duration-300"
                  >
                    <MapPin className="w-4 h-4" />
                    <span className="hidden sm:inline">Tours</span>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="hajj" className="space-y-6">
                  <form onSubmit={(e) => handleSubmit(e, 'Hajj')} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="hajj-package" className="text-gray-700 font-semibold">Hajj Package</Label>
                        <Select value={formData.package} onValueChange={(value) => handleInputChange('package', value)}>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="Select package type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="economy">Economy Package - PKR 450,000</SelectItem>
                            <SelectItem value="standard">Standard Package - PKR 650,000</SelectItem>
                            <SelectItem value="premium">Premium Package - PKR 850,000</SelectItem>
                            <SelectItem value="vip">VIP Package - PKR 1,200,000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="hajj-year" className="text-gray-700 font-semibold">Hajj Year</Label>
                        <Select value={formData.hajjYear} onValueChange={(value) => handleInputChange('hajjYear', value)}>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="Select year" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="2025">Hajj 2025</SelectItem>
                            <SelectItem value="2026">Hajj 2026</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="travelers" className="text-gray-700 font-semibold">Number of Travelers</Label>
                        <Input 
                          type="number" 
                          placeholder="2" 
                          min="1" 
                          max="10"
                          value={formData.travelers}
                          onChange={(e) => handleInputChange('travelers', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="city" className="text-gray-700 font-semibold">Departure City</Label>
                        <Select value={formData.departureCity} onValueChange={(value) => handleInputChange('departureCity', value)}>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="Select city" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="karachi">Karachi</SelectItem>
                            <SelectItem value="lahore">Lahore</SelectItem>
                            <SelectItem value="islamabad">Islamabad</SelectItem>
                            <SelectItem value="peshawar">Peshawar</SelectItem>
                            <SelectItem value="quetta">Quetta</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button 
                      type="submit" 
                      variant="golden" 
                      size="lg" 
                      className="w-full"
                      loading={loading}
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Get Hajj Quote
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="umrah" className="space-y-6">
                  <form onSubmit={(e) => handleSubmit(e, 'Umrah')} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="umrah-duration" className="text-gray-700 font-semibold">Duration</Label>
                        <Select value={formData.duration} onValueChange={(value) => handleInputChange('duration', value)}>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="Select duration" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="7days">7 Days - PKR 85,000</SelectItem>
                            <SelectItem value="10days">10 Days - PKR 120,000</SelectItem>
                            <SelectItem value="14days">14 Days - PKR 160,000</SelectItem>
                            <SelectItem value="21days">21 Days - PKR 220,000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="umrah-date" className="text-gray-700 font-semibold">Preferred Date</Label>
                        <Input 
                          type="date" 
                          value={formData.travelDate}
                          onChange={(e) => handleInputChange('travelDate', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="travelers" className="text-gray-700 font-semibold">Number of Travelers</Label>
                        <Input 
                          type="number" 
                          placeholder="2" 
                          min="1" 
                          max="10"
                          value={formData.travelers}
                          onChange={(e) => handleInputChange('travelers', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="hotel-category" className="text-gray-700 font-semibold">Hotel Category</Label>
                        <Select value={formData.hotelCategory} onValueChange={(value) => handleInputChange('hotelCategory', value)}>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="3star">3 Star - Walking Distance</SelectItem>
                            <SelectItem value="4star">4 Star - 5 Min to Haram</SelectItem>
                            <SelectItem value="5star">5 Star - Adjacent to Haram</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button 
                      type="submit" 
                      variant="golden" 
                      size="lg" 
                      className="w-full"
                      loading={loading}
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Get Umrah Quote
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="flights" className="space-y-6">
                  <form onSubmit={(e) => handleSubmit(e, 'Flight')} className="space-y-6">
                    <div className="flex justify-center mb-6">
                      <div className="flex bg-gray-100 rounded-lg p-1">
                        <button
                          type="button"
                          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                            formData.tripType === 'roundtrip'
                              ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-white shadow-sm'
                              : 'text-gray-600 hover:text-gray-800'
                          }`}
                          onClick={() => handleInputChange('tripType', 'roundtrip')}
                        >
                          Round Trip
                        </button>
                        <button
                          type="button"
                          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                            formData.tripType === 'oneway'
                              ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-white shadow-sm'
                              : 'text-gray-600 hover:text-gray-800'
                          }`}
                          onClick={() => handleInputChange('tripType', 'oneway')}
                        >
                          One Way
                        </button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="from" className="text-gray-700 font-semibold">From</Label>
                        <Input 
                          placeholder="Departure city" 
                          value={formData.from}
                          onChange={(e) => handleInputChange('from', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="to" className="text-gray-700 font-semibold">To</Label>
                        <Input 
                          placeholder="Destination city" 
                          value={formData.to}
                          onChange={(e) => handleInputChange('to', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="departure" className="text-gray-700 font-semibold">Departure Date</Label>
                        <Input 
                          type="date" 
                          value={formData.departure}
                          onChange={(e) => handleInputChange('departure', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      {formData.tripType === 'roundtrip' && (
                        <div>
                          <Label htmlFor="return" className="text-gray-700 font-semibold">Return Date</Label>
                          <Input 
                            type="date" 
                            value={formData.return}
                            onChange={(e) => handleInputChange('return', e.target.value)}
                            className="form-input"
                          />
                        </div>
                      )}
                      <div>
                        <Label htmlFor="travelers" className="text-gray-700 font-semibold">Travelers</Label>
                        <Input 
                          type="number" 
                          placeholder="1" 
                          min="1" 
                          max="10"
                          value={formData.travelers}
                          onChange={(e) => handleInputChange('travelers', e.target.value)}
                          className="form-input"
                        />
                      </div>
                    </div>
                    <Button 
                      type="submit" 
                      variant="default" 
                      size="lg" 
                      className="w-full"
                      loading={loading}
                    >
                      <Plane className="w-5 h-5 mr-2" />
                      Search Flights
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="tours" className="space-y-6">
                  <form onSubmit={(e) => handleSubmit(e, 'Tour')} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="destination" className="text-gray-700 font-semibold">Destination</Label>
                        <Select value={formData.destination} onValueChange={(value) => handleInputChange('destination', value)}>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="Select destination" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="malaysia">Malaysia - PKR 85,000</SelectItem>
                            <SelectItem value="singapore">Singapore - PKR 95,000</SelectItem>
                            <SelectItem value="thailand">Thailand - PKR 75,000</SelectItem>
                            <SelectItem value="combined">Malaysia + Singapore - PKR 150,000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="duration" className="text-gray-700 font-semibold">Duration</Label>
                        <Select value={formData.duration} onValueChange={(value) => handleInputChange('duration', value)}>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="Select duration" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="3days">3 Days 2 Nights</SelectItem>
                            <SelectItem value="5days">5 Days 4 Nights</SelectItem>
                            <SelectItem value="7days">7 Days 6 Nights</SelectItem>
                            <SelectItem value="10days">10 Days 9 Nights</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="travelers" className="text-gray-700 font-semibold">Number of Travelers</Label>
                        <Input 
                          type="number" 
                          placeholder="2" 
                          min="1" 
                          max="10"
                          value={formData.travelers}
                          onChange={(e) => handleInputChange('travelers', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="travel-date" className="text-gray-700 font-semibold">Travel Date</Label>
                        <Input 
                          type="date" 
                          value={formData.travelDate}
                          onChange={(e) => handleInputChange('travelDate', e.target.value)}
                          className="form-input"
                        />
                      </div>
                    </div>
                    <Button 
                      type="submit" 
                      variant="default" 
                      size="lg" 
                      className="w-full"
                      loading={loading}
                    >
                      <MapPin className="w-5 h-5 mr-2" />
                      Get Tour Quote
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>

              {/* Quick Contact Section */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Need Immediate Assistance?</h3>
                  <p className="text-gray-600">Our travel experts are available 24/7 to help you</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button 
                    variant="outlineGolden" 
                    className="w-full"
                    onClick={handleContactClick}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Us Now
                  </Button>
                  <Button 
                    variant="outlineGolden" 
                    className="w-full"
                    onClick={handleWhatsAppClick}
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    WhatsApp
                  </Button>
                  <Button 
                    variant="outlineGolden" 
                    className="w-full"
                    onClick={handleContactClick}
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Email Us
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;