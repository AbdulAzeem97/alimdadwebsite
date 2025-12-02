import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Plane, Users, MapPin, Phone, Mail, Send, CheckCircle, MessageCircle, GraduationCap, Globe } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const BookingSection = () => {
  const [formData, setFormData] = useState({
    // Common fields
    clientName: '',
    contactNumber: '',
    email: '',
    travelers: '1',
    
    // Hajj fields
    hajjPackage: '',
    hajjYear: '',
    hajjDays: '',
    departureCity: '',
    customCity: '',
    passportNumber: '',
    passportExpiry: '',
    
    // Umrah fields
    umrahDays: '',
    umrahDate: '',
    hotelCategory: '',
    
    // Flight fields
    from: '',
    to: '',
    departure: '',
    return: '',
    tripType: 'roundtrip',
    
    // Visit Visa fields
    visaCountry: '',
    visaTravelDate: '',
    
    // Tour fields
    tourDestination: '',
    tourDays: '',
    tourDate: '',
    
    // Study Abroad fields
    studentName: '',
    studyCountry: '',
    lastQualification: '',
    studyBudget: '',
    studentContact: '',
    studentEmail: ''
  });

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('hajj');
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getDepartmentContacts = (serviceType: string) => {
    const contacts = {
      hajj: {
        whatsapp: 'https://wa.me/923330221143',
        email: 'hajj@aitravels.com',
        phone: '+92 333 0221143'
      },
      umrah: {
        whatsapp: 'https://wa.me/923330221143',
        email: 'hajj@aitravels.com',
        phone: '+92 333 0221143'
      },
      flights: {
        whatsapp: 'https://wa.me/923330221141',
        email: 'tickets@aitravels.com',
        phone: '+92 333 0221141'
      },
      visa: {
        whatsapp: 'https://wa.me/923300499582',
        email: 'visa@aitravels.com',
        phone: '+92 330 0499582'
      },
      tours: {
        whatsapp: 'https://wa.me/923300499582',
        email: 'tours@aitravels.com',
        phone: '+92 330 0499582'
      },
      study: {
        whatsapp: 'https://wa.me/923330221140',
        email: 'study@aitravels.com',
        phone: '+92 330 0221140'
      }
    };
    return contacts[serviceType] || contacts.flights;
  };

  const handleSubmit = async (e: React.FormEvent, serviceType: string) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Prepare data based on service type
      let requestData: any = {
        packageType: serviceType,
        name: formData.clientName || formData.studentName,
        email: formData.email || formData.studentEmail,
        phone: formData.contactNumber || formData.studentContact,
        adults: parseInt(formData.travelers || '1', 10),
        travelers: parseInt(formData.travelers || '1', 10),
      };

      // Add service-specific fields
      if (serviceType === 'hajj') {
        requestData.packageName = formData.hajjPackage || 'Hajj Package';
        requestData.travelDate = formData.hajjYear || '';
        requestData.departureCity = formData.departureCity || formData.customCity || '';
        requestData.days = formData.hajjDays || '';
        requestData.passportNumber = formData.passportNumber || '';
        requestData.passportExpiry = formData.passportExpiry || '';
      } else if (serviceType === 'umrah') {
        requestData.packageName = `Umrah Package - ${formData.hotelCategory || 'Standard'}`;
        requestData.travelDate = formData.umrahDate || '';
        requestData.days = formData.umrahDays || '';
        requestData.hotelCategory = formData.hotelCategory || '';
        requestData.passportNumber = formData.passportNumber || '';
        requestData.passportExpiry = formData.passportExpiry || '';
      } else if (serviceType === 'flights') {
        requestData.packageName = `Flight Booking - ${formData.from || ''} to ${formData.to || ''}`;
        requestData.travelDate = formData.departure || '';
        requestData.returnDate = formData.return || '';
        requestData.from = formData.from || '';
        requestData.to = formData.to || '';
        requestData.tripType = formData.tripType || 'one-way';
      } else if (serviceType === 'visas') {
        requestData.packageName = `Visa Application - ${formData.visaCountry || 'General'}`;
        requestData.travelDate = formData.visaTravelDate || '';
        requestData.visaCountry = formData.visaCountry || '';
      } else if (serviceType === 'tours') {
        requestData.packageName = `Tour Package - ${formData.tourDestination || 'General'}`;
        requestData.travelDate = formData.tourDate || '';
        requestData.days = formData.tourDays || '';
        requestData.destination = formData.tourDestination || '';
      } else if (serviceType === 'study-abroad') {
        requestData.packageName = `Study Abroad - ${formData.studyCountry}`;
        requestData.studyCountry = formData.studyCountry;
        requestData.lastQualification = formData.lastQualification;
        requestData.studyBudget = formData.studyBudget;
      }

      // Send to backend
      const response = await fetch('https://www.aitravels.com/backend/booking-handler.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('Non-JSON response received:', text.substring(0, 200));
        throw new Error('Server returned an error. Please check if the backend is properly configured.');
      }

      const result = await response.json();
      
      // Log validation errors for debugging
      if (!result.success && result.errors) {
        console.error('Validation errors:', result.errors);
        console.error('Request data sent:', requestData);
      }

      if (result.success) {
        toast({
          title: "Quote Request Submitted! 🎉",
          description: result.message || `Your ${serviceType} request has been sent. We'll contact you within 24 hours.`,
        });

        // Reset form
        setFormData({
          clientName: '',
          contactNumber: '',
          email: '',
          travelers: '1',
          hajjPackage: '',
          hajjYear: '',
          hajjDays: '',
          departureCity: '',
          customCity: '',
          passportNumber: '',
          passportExpiry: '',
          umrahDays: '',
          umrahDate: '',
          hotelCategory: '',
          from: '',
          to: '',
          departure: '',
          return: '',
          tripType: 'roundtrip',
          visaCountry: '',
          visaTravelDate: '',
          tourDestination: '',
          tourDays: '',
          tourDate: '',
          studentName: '',
          studyCountry: '',
          lastQualification: '',
          studyBudget: '',
          studentContact: '',
          studentEmail: ''
        });
      } else {
        // Show detailed error message with validation errors
        const errorMessage = result.errors && result.errors.length > 0
          ? `Validation failed: ${result.errors.join(', ')}`
          : result.message || 'Failed to submit request';
        throw new Error(errorMessage);
      }
    } catch (error: any) {
      console.error('Error submitting request:', error);
      const errorMessage = error instanceof Error 
        ? error.message 
        : "Failed to submit request. Please check your connection and try again, or contact us directly via phone/WhatsApp.";
      toast({
        title: "Error Submitting Request",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppClick = (serviceType: string) => {
    const contacts = getDepartmentContacts(serviceType);
    const message = encodeURIComponent(`Hi! I'm interested in your ${serviceType} services. Can you please provide more information?`);
    window.open(`${contacts.whatsapp}?text=${message}`, '_blank');
  };

  const handleEmailClick = (serviceType: string) => {
    const contacts = getDepartmentContacts(serviceType);
    const subject = encodeURIComponent(`Inquiry about ${serviceType} services`);
    const body = encodeURIComponent(`Hello,\n\nI am interested in your ${serviceType} services. Please provide more information.\n\nThank you.`);
    window.open(`mailto:${contacts.email}?subject=${subject}&body=${body}`, '_blank');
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

        <div className="max-w-6xl mx-auto">
          <Card className="bg-white shadow-2xl border-0 overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-center py-8">
              <CardTitle className="text-2xl md:text-3xl font-bold">Search & Book</CardTitle>
              <p className="text-yellow-100 mt-2">Choose your service and get instant quotes</p>
            </CardHeader>
            <CardContent className="p-6 md:p-8">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 mb-8 bg-gray-100 p-1 rounded-xl">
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
                    value="visa" 
                    className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-amber-500 data-[state=active]:text-white rounded-lg transition-all duration-300"
                  >
                    <Globe className="w-4 h-4" />
                    <span className="hidden sm:inline">Visit Visa</span>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="tours" 
                    className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-amber-500 data-[state=active]:text-white rounded-lg transition-all duration-300"
                  >
                    <MapPin className="w-4 h-4" />
                    <span className="hidden sm:inline">Visit Visa & Tours</span>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="study" 
                    className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-amber-500 data-[state=active]:text-white rounded-lg transition-all duration-300"
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span className="hidden sm:inline">Study Abroad</span>
                  </TabsTrigger>
                </TabsList>

                {/* Hajj Tab */}
                <TabsContent value="hajj" className="space-y-6">
                  <form onSubmit={(e) => handleSubmit(e, 'hajj')} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="hajj-package" className="text-gray-700 font-semibold">Hajj Package</Label>
                        <Select value={formData.hajjPackage} onValueChange={(value) => handleInputChange('hajjPackage', value)}>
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
                            <SelectItem value="2027">Hajj 2027</SelectItem>
                            <SelectItem value="2028">Hajj 2028</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="hajj-days" className="text-gray-700 font-semibold">Number of Days</Label>
                        <Input 
                          type="number" 
                          placeholder="Enter number of days" 
                          min="1" 
                          max="30"
                          value={formData.hajjDays}
                          onChange={(e) => handleInputChange('hajjDays', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="departure-city" className="text-gray-700 font-semibold">Departure City</Label>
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
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {formData.departureCity === 'other' && (
                        <div className="md:col-span-2">
                          <Label htmlFor="custom-city" className="text-gray-700 font-semibold">City Name</Label>
                          <Input 
                            placeholder="Enter your city name" 
                            value={formData.customCity}
                            onChange={(e) => handleInputChange('customCity', e.target.value)}
                            className="form-input"
                          />
                        </div>
                      )}
                    </div>
                    
                    {/* Client Information */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-200">
                      <div>
                        <Label htmlFor="client-name" className="text-gray-700 font-semibold">Client Name *</Label>
                        <Input 
                          placeholder="Your full name" 
                          value={formData.clientName}
                          onChange={(e) => handleInputChange('clientName', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-number" className="text-gray-700 font-semibold">Contact Number *</Label>
                        <Input 
                          placeholder="+92 300 1234567" 
                          value={formData.contactNumber}
                          onChange={(e) => handleInputChange('contactNumber', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-gray-700 font-semibold">Email Address *</Label>
                        <Input 
                          type="email"
                          placeholder="your@email.com" 
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    {/* Passport Information - Required for Hajj */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-200">
                      <div>
                        <Label htmlFor="passport-number" className="text-gray-700 font-semibold">Passport Number *</Label>
                        <Input 
                          placeholder="Enter passport number" 
                          value={formData.passportNumber}
                          onChange={(e) => handleInputChange('passportNumber', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="passport-expiry" className="text-gray-700 font-semibold">Passport Expiry Date *</Label>
                        <Input 
                          type="date"
                          value={formData.passportExpiry}
                          onChange={(e) => handleInputChange('passportExpiry', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      type="submit" 
                      variant="golden" 
                        size="lg" 
                        className="flex-1"
                      loading={loading}
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Get Hajj Quote
                    </Button>
                      <Button 
                        type="button"
                        variant="outlineGolden" 
                        size="lg" 
                        className="flex-1"
                        onClick={() => handleWhatsAppClick('hajj')}
                      >
                        <MessageCircle className="w-5 h-5 mr-2" />
                        WhatsApp
                      </Button>
                      <Button 
                        type="button"
                        variant="outlineGolden" 
                        size="lg" 
                        className="flex-1"
                        onClick={() => handleEmailClick('hajj')}
                      >
                        <Mail className="w-5 h-5 mr-2" />
                        Email
                      </Button>
                    </div>
                  </form>
                </TabsContent>

                {/* Umrah Tab */}
                <TabsContent value="umrah" className="space-y-6">
                  <form onSubmit={(e) => handleSubmit(e, 'umrah')} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="umrah-days" className="text-gray-700 font-semibold">Duration (Days)</Label>
                        <Input 
                          type="number" 
                          placeholder="Enter number of days" 
                          min="1" 
                          max="30"
                          value={formData.umrahDays}
                          onChange={(e) => handleInputChange('umrahDays', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="umrah-date" className="text-gray-700 font-semibold">Preferred Date</Label>
                        <Input 
                          type="date" 
                          value={formData.umrahDate}
                          onChange={(e) => handleInputChange('umrahDate', e.target.value)}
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
                            <SelectItem value="economy">Economy Hotel</SelectItem>
                            <SelectItem value="3star">3 Star - Walking Distance</SelectItem>
                            <SelectItem value="4star">4 Star - 5 Min to Haram</SelectItem>
                            <SelectItem value="5star">5 Star - Adjacent to Haram</SelectItem>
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
                    </div>
                    
                    {/* Client Information */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-200">
                      <div>
                        <Label htmlFor="client-name" className="text-gray-700 font-semibold">Client Name *</Label>
                        <Input 
                          placeholder="Your full name" 
                          value={formData.clientName}
                          onChange={(e) => handleInputChange('clientName', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-number" className="text-gray-700 font-semibold">Contact Number *</Label>
                        <Input 
                          placeholder="+92 300 1234567" 
                          value={formData.contactNumber}
                          onChange={(e) => handleInputChange('contactNumber', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-gray-700 font-semibold">Email Address *</Label>
                        <Input 
                          type="email"
                          placeholder="your@email.com" 
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    {/* Passport Information - Required for Umrah */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-200">
                      <div>
                        <Label htmlFor="passport-number" className="text-gray-700 font-semibold">Passport Number *</Label>
                        <Input 
                          placeholder="Enter passport number" 
                          value={formData.passportNumber}
                          onChange={(e) => handleInputChange('passportNumber', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="passport-expiry" className="text-gray-700 font-semibold">Passport Expiry Date *</Label>
                        <Input 
                          type="date"
                          value={formData.passportExpiry}
                          onChange={(e) => handleInputChange('passportExpiry', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      type="submit" 
                      variant="golden" 
                        size="lg" 
                        className="flex-1"
                      loading={loading}
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Get Umrah Quote
                    </Button>
                      <Button 
                        type="button"
                        variant="outlineGolden" 
                        size="lg" 
                        className="flex-1"
                        onClick={() => handleWhatsAppClick('umrah')}
                      >
                        <MessageCircle className="w-5 h-5 mr-2" />
                        WhatsApp
                      </Button>
                      <Button 
                        type="button"
                        variant="outlineGolden" 
                        size="lg" 
                        className="flex-1"
                        onClick={() => handleEmailClick('umrah')}
                      >
                        <Mail className="w-5 h-5 mr-2" />
                        Email
                      </Button>
                    </div>
                  </form>
                </TabsContent>

                {/* Flights Tab */}
                <TabsContent value="flights" className="space-y-6">
                  <form onSubmit={(e) => handleSubmit(e, 'flights')} className="space-y-6">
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
                    
                    {/* Client Information */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-200">
                      <div>
                        <Label htmlFor="client-name" className="text-gray-700 font-semibold">Client Name *</Label>
                        <Input 
                          placeholder="Your full name" 
                          value={formData.clientName}
                          onChange={(e) => handleInputChange('clientName', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-number" className="text-gray-700 font-semibold">Contact Number *</Label>
                        <Input 
                          placeholder="+92 300 1234567" 
                          value={formData.contactNumber}
                          onChange={(e) => handleInputChange('contactNumber', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-gray-700 font-semibold">Email Address *</Label>
                        <Input 
                          type="email"
                          placeholder="your@email.com" 
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      type="submit" 
                      variant="default" 
                      size="lg" 
                        className="flex-1"
                      loading={loading}
                    >
                      <Plane className="w-5 h-5 mr-2" />
                      Search Flights
                    </Button>
                      <Button 
                        type="button"
                        variant="outlineGolden" 
                        size="lg" 
                        className="flex-1"
                        onClick={() => handleWhatsAppClick('flights')}
                      >
                        <MessageCircle className="w-5 h-5 mr-2" />
                        WhatsApp
                      </Button>
                      <Button 
                        type="button"
                        variant="outlineGolden" 
                        size="lg" 
                        className="flex-1"
                        onClick={() => handleEmailClick('flights')}
                      >
                        <Mail className="w-5 h-5 mr-2" />
                        Email
                      </Button>
                    </div>
                  </form>
                </TabsContent>

                {/* Visit Visa Tab */}
                <TabsContent value="visa" className="space-y-6">
                  <form onSubmit={(e) => handleSubmit(e, 'visa')} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="visa-country" className="text-gray-700 font-semibold">Country</Label>
                        <Select value={formData.visaCountry} onValueChange={(value) => handleInputChange('visaCountry', value)}>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="Select country" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="usa">United States</SelectItem>
                            <SelectItem value="canada">Canada</SelectItem>
                            <SelectItem value="uk">United Kingdom</SelectItem>
                            <SelectItem value="germany">Germany</SelectItem>
                            <SelectItem value="france">France</SelectItem>
                            <SelectItem value="italy">Italy</SelectItem>
                            <SelectItem value="spain">Spain</SelectItem>
                            <SelectItem value="netherlands">Netherlands</SelectItem>
                            <SelectItem value="australia">Australia</SelectItem>
                            <SelectItem value="malaysia">Malaysia</SelectItem>
                            <SelectItem value="china">China</SelectItem>
                            <SelectItem value="turkey">Turkey</SelectItem>
                            <SelectItem value="uae">UAE</SelectItem>
                            <SelectItem value="saudi">Saudi Arabia</SelectItem>
                            <SelectItem value="japan">Japan</SelectItem>
                            <SelectItem value="south-korea">South Korea</SelectItem>
                            <SelectItem value="singapore">Singapore</SelectItem>
                            <SelectItem value="thailand">Thailand</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="visa-travelers" className="text-gray-700 font-semibold">Number of Travelers</Label>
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
                      <div>
                        <Label htmlFor="visa-travel-date" className="text-gray-700 font-semibold">Intended Travel Date</Label>
                        <Input 
                          type="date" 
                          value={formData.visaTravelDate}
                          onChange={(e) => handleInputChange('visaTravelDate', e.target.value)}
                          className="form-input"
                        />
                      </div>
                    </div>
                    
                    {/* Client Information */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-200">
                      <div>
                        <Label htmlFor="client-name" className="text-gray-700 font-semibold">Client Name *</Label>
                        <Input 
                          placeholder="Your full name" 
                          value={formData.clientName}
                          onChange={(e) => handleInputChange('clientName', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-number" className="text-gray-700 font-semibold">Contact Number *</Label>
                        <Input 
                          placeholder="+92 300 1234567" 
                          value={formData.contactNumber}
                          onChange={(e) => handleInputChange('contactNumber', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-gray-700 font-semibold">Email Address *</Label>
                        <Input 
                          type="email"
                          placeholder="your@email.com" 
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button 
                        type="submit" 
                        variant="default" 
                        size="lg" 
                        className="flex-1"
                        loading={loading}
                      >
                        <Globe className="w-5 h-5 mr-2" />
                        Get Visa Quote
                      </Button>
                      <Button 
                        type="button"
                        variant="outlineGolden" 
                        size="lg" 
                        className="flex-1"
                        onClick={() => handleWhatsAppClick('visa')}
                      >
                        <MessageCircle className="w-5 h-5 mr-2" />
                        WhatsApp
                      </Button>
                      <Button 
                        type="button"
                        variant="outlineGolden" 
                        size="lg" 
                        className="flex-1"
                        onClick={() => handleEmailClick('visa')}
                      >
                        <Mail className="w-5 h-5 mr-2" />
                        Email
                      </Button>
                    </div>
                  </form>
                </TabsContent>

                {/* Tours Tab */}
                <TabsContent value="tours" className="space-y-6">
                  <form onSubmit={(e) => handleSubmit(e, 'tours')} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="tour-destination" className="text-gray-700 font-semibold">Destination</Label>
                        <Input 
                          placeholder="Enter destination (e.g., Malaysia, Singapore, Thailand)" 
                          value={formData.tourDestination}
                          onChange={(e) => handleInputChange('tourDestination', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="tour-days" className="text-gray-700 font-semibold">Duration (Days)</Label>
                        <Input 
                          type="number" 
                          placeholder="Enter number of days" 
                          min="1" 
                          max="30"
                          value={formData.tourDays}
                          onChange={(e) => handleInputChange('tourDays', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="tour-travelers" className="text-gray-700 font-semibold">Number of Travelers</Label>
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
                        <Label htmlFor="tour-date" className="text-gray-700 font-semibold">Travel Date</Label>
                        <Input 
                          type="date" 
                          value={formData.tourDate}
                          onChange={(e) => handleInputChange('tourDate', e.target.value)}
                          className="form-input"
                        />
                      </div>
                    </div>
                    
                    {/* Client Information */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-200">
                      <div>
                        <Label htmlFor="client-name" className="text-gray-700 font-semibold">Client Name *</Label>
                        <Input 
                          placeholder="Your full name" 
                          value={formData.clientName}
                          onChange={(e) => handleInputChange('clientName', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-number" className="text-gray-700 font-semibold">Contact Number *</Label>
                        <Input 
                          placeholder="+92 300 1234567" 
                          value={formData.contactNumber}
                          onChange={(e) => handleInputChange('contactNumber', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-gray-700 font-semibold">Email Address *</Label>
                        <Input 
                          type="email"
                          placeholder="your@email.com" 
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      type="submit" 
                      variant="default" 
                      size="lg" 
                        className="flex-1"
                      loading={loading}
                    >
                      <MapPin className="w-5 h-5 mr-2" />
                      Get Tour Quote
                    </Button>
                      <Button 
                        type="button"
                        variant="outlineGolden" 
                        size="lg" 
                        className="flex-1"
                        onClick={() => handleWhatsAppClick('tours')}
                      >
                        <MessageCircle className="w-5 h-5 mr-2" />
                        WhatsApp
                      </Button>
                      <Button 
                        type="button"
                        variant="outlineGolden" 
                        size="lg" 
                        className="flex-1"
                        onClick={() => handleEmailClick('tours')}
                      >
                        <Mail className="w-5 h-5 mr-2" />
                        Email
                      </Button>
                    </div>
                  </form>
                </TabsContent>

                {/* Study Abroad Tab */}
                <TabsContent value="study" className="space-y-6">
                  <form onSubmit={(e) => handleSubmit(e, 'study')} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="student-name" className="text-gray-700 font-semibold">Student Name *</Label>
                        <Input 
                          placeholder="Full name of the student" 
                          value={formData.studentName}
                          onChange={(e) => handleInputChange('studentName', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="study-country" className="text-gray-700 font-semibold">Country *</Label>
                        <Select value={formData.studyCountry} onValueChange={(value) => handleInputChange('studyCountry', value)}>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="Select country" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="usa">United States</SelectItem>
                            <SelectItem value="canada">Canada</SelectItem>
                            <SelectItem value="uk">United Kingdom</SelectItem>
                            <SelectItem value="germany">Germany</SelectItem>
                            <SelectItem value="france">France</SelectItem>
                            <SelectItem value="italy">Italy</SelectItem>
                            <SelectItem value="spain">Spain</SelectItem>
                            <SelectItem value="netherlands">Netherlands</SelectItem>
                            <SelectItem value="australia">Australia</SelectItem>
                            <SelectItem value="malaysia">Malaysia</SelectItem>
                            <SelectItem value="china">China</SelectItem>
                            <SelectItem value="turkey">Turkey</SelectItem>
                            <SelectItem value="uae">UAE</SelectItem>
                            <SelectItem value="japan">Japan</SelectItem>
                            <SelectItem value="south-korea">South Korea</SelectItem>
                            <SelectItem value="singapore">Singapore</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="last-qualification" className="text-gray-700 font-semibold">Last Qualification *</Label>
                        <Select value={formData.lastQualification} onValueChange={(value) => handleInputChange('lastQualification', value)}>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="Select qualification" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="matric">Matric (10th Grade)</SelectItem>
                            <SelectItem value="intermediate">Intermediate (12th Grade)</SelectItem>
                            <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                            <SelectItem value="master">Master's Degree</SelectItem>
                            <SelectItem value="phd">PhD</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="study-budget" className="text-gray-700 font-semibold">Your Budget for Study *</Label>
                        <Select value={formData.studyBudget} onValueChange={(value) => handleInputChange('studyBudget', value)}>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="Select budget range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="under-10k">Under $10,000</SelectItem>
                            <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                            <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                            <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                            <SelectItem value="over-100k">Over $100,000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="student-contact" className="text-gray-700 font-semibold">Contact Number *</Label>
                        <Input 
                          placeholder="+92 300 1234567" 
                          value={formData.studentContact}
                          onChange={(e) => handleInputChange('studentContact', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="student-email" className="text-gray-700 font-semibold">Email Address *</Label>
                        <Input 
                          type="email"
                          placeholder="student@email.com" 
                          value={formData.studentEmail}
                          onChange={(e) => handleInputChange('studentEmail', e.target.value)}
                          className="form-input"
                          required
                        />
                      </div>
                </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                        type="submit" 
                        variant="default" 
                        size="lg" 
                        className="flex-1"
                        loading={loading}
                      >
                        <GraduationCap className="w-5 h-5 mr-2" />
                        Get Study Quote
                  </Button>
                  <Button 
                        type="button"
                    variant="outlineGolden" 
                        size="lg" 
                        className="flex-1"
                        onClick={() => handleWhatsAppClick('study')}
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    WhatsApp
                  </Button>
                  <Button 
                        type="button"
                    variant="outlineGolden" 
                        size="lg" 
                        className="flex-1"
                        onClick={() => handleEmailClick('study')}
                  >
                    <Mail className="w-5 h-5 mr-2" />
                        Email
                  </Button>
                </div>
                  </form>
                </TabsContent>
              </Tabs>

            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;