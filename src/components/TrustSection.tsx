import { Shield, CheckCircle, Award, Star, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import iataLogo from "@/assets/iata.jpg";
import ministryLogo from "@/assets/images (1).jpg";
import certificationLogo from "@/assets/download.png";

const TrustSection = () => {
  const handleContactClick = () => {
    window.location.href = '/contact';
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-6 py-2 bg-yellow-100 rounded-full mb-6">
            <Shield className="w-5 h-5 text-yellow-600 mr-2" />
            <span className="text-yellow-800 font-bold">Trust & Certification</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Why Trust <span className="text-yellow-600">AL IMDAD TRAVELS</span>?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We are a government-authorized travel agency with over 20 years of experience in serving pilgrims and travelers worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* Licensed & Certified */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-yellow-200 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-amber-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg border border-yellow-500/20">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Licensed & Certified</h3>
            <p className="text-gray-600 text-center mb-6">
              Government-authorized travel agency with all necessary licenses and certifications for Hajj and Umrah services.
            </p>
            <div className="flex items-center justify-center space-x-2">
              <CheckCircle className="w-5 h-5 text-yellow-500" />
              <span className="text-sm text-yellow-600 font-semibold">Fully Licensed</span>
            </div>
          </div>

          {/* Years of Experience */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-yellow-200 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">20+ Years Experience</h3>
            <p className="text-gray-600 text-center mb-6">
              Over 20 years of experience in organizing Hajj and Umrah journeys with thousands of satisfied customers.
            </p>
            <div className="flex items-center justify-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="text-sm text-yellow-600 font-semibold">Proven Track Record</span>
            </div>
          </div>

          {/* Customer Satisfaction */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-yellow-200 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg border border-yellow-500/20">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">20,000+ Happy Customers</h3>
            <p className="text-gray-600 text-center mb-6">
              Successfully served over 20,000 pilgrims and travelers with 100% customer satisfaction rate.
            </p>
            <div className="flex items-center justify-center space-x-2">
              <CheckCircle className="w-5 h-5 text-amber-500" />
              <span className="text-sm text-amber-600 font-semibold">100% Satisfaction</span>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-yellow-200">
          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Our Certifications & Awards</h3>
            <p className="text-gray-600">Recognized by government authorities and industry leaders</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Government License */}
            <div className="text-center">
              <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg p-2 border-2 border-green-200">
                <img 
                  src={certificationLogo} 
                  alt="Government License" 
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <h4 className="font-semibold text-gray-900">Government Licensed</h4>
              <p className="text-sm text-gray-600">Authorized by Ministry of Religious Affairs</p>
            </div>
            
            {/* ISO Certification */}
            <div className="text-center">
              <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg p-2 border-2 border-yellow-200">
                <div className="w-full h-full bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl flex items-center justify-center">
                  <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="#D97706" strokeWidth="2" fill="none"/>
                    <path d="M8 12L11 15L16 9" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <text x="12" y="16" textAnchor="middle" fontSize="2.5" fill="#D97706" fontWeight="bold">ISO</text>
                    <text x="12" y="18.5" textAnchor="middle" fontSize="1.8" fill="#D97706">9001</text>
                  </svg>
                </div>
              </div>
              <h4 className="font-semibold text-gray-900">ISO Certified</h4>
              <p className="text-sm text-gray-600">Quality Management System</p>
            </div>
            
            {/* IATA Membership */}
            <div className="text-center">
              <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg p-2 border-2 border-blue-200">
                <img 
                  src={iataLogo} 
                  alt="IATA Member" 
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <h4 className="font-semibold text-gray-900">IATA Member</h4>
              <p className="text-sm text-gray-600">International Air Transport Association</p>
            </div>
            
            {/* Saudi Approval */}
            <div className="text-center">
              <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg p-2 border-2 border-green-200 overflow-hidden">
                <img 
                  src={ministryLogo} 
                  alt="Saudi Ministry of Hajj" 
                  className="w-full h-full object-cover rounded-xl scale-150"
                />
              </div>
              <h4 className="font-semibold text-gray-900">Saudi Approved</h4>
              <p className="text-sm text-gray-600">Authorized by Saudi Ministry of Hajj</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-8">
            <Button 
              variant="golden" 
              size="lg"
              onClick={handleContactClick}
              className="shadow-lg hover:shadow-xl"
            >
              <Shield className="w-5 h-5 mr-2" />
              Contact Our Certified Team
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
