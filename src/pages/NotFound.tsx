import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search, MapPin } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      <Header />
      
      <main className="flex items-center justify-center min-h-[80vh] px-4">
        <div className="text-center max-w-2xl mx-auto">
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-8xl md:text-9xl font-black bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent leading-none">
              404
            </h1>
          </div>

          {/* Error Message */}
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Oops! Page Not Found
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              The page you're looking for doesn't exist or has been moved.
            </p>
            <p className="text-sm text-gray-500">
              You tried to access: <span className="font-mono bg-gray-100 px-2 py-1 rounded">{location.pathname}</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              variant="golden" 
              size="lg"
              onClick={() => window.location.href = '/'}
              className="shadow-lg hover:shadow-xl"
            >
              <Home className="w-5 h-5 mr-2" />
              Return to Home
            </Button>
            <Button 
              variant="outlineGolden" 
              size="lg"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Go Back
            </Button>
          </div>

          {/* Quick Links */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-yellow-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Popular Pages</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.location.href = '/hajj'}
                className="justify-start border-yellow-200 text-yellow-700 hover:bg-yellow-50"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Hajj 2025
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.location.href = '/umrah'}
                className="justify-start border-yellow-200 text-yellow-700 hover:bg-yellow-50"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Umrah Packages
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.location.href = '/tickets'}
                className="justify-start border-yellow-200 text-yellow-700 hover:bg-yellow-50"
              >
                <Search className="w-4 h-4 mr-2" />
                Flight Tickets
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.location.href = '/contact'}
                className="justify-start border-yellow-200 text-yellow-700 hover:bg-yellow-50"
              >
                <Search className="w-4 h-4 mr-2" />
                Contact Us
              </Button>
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-8 text-sm text-gray-500">
            <p>Need help? Contact us at <a href="tel:+923330221141" className="text-yellow-600 hover:text-yellow-700 font-semibold">+92 333 0221141</a></p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
