import { Button } from "@/components/ui/button";
import { Crown, Star, CheckCircle, Users, Award, Shield, Phone, MessageCircle, ArrowRight, Plane, Globe, FileText, GraduationCap, ArrowRightCircle } from "lucide-react";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const handleServiceClick = (route: string) => {
    window.location.href = route;
  };

  const handleContactClick = () => {
    window.location.href = '/contact';
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'm interested in your travel services. Can you please provide more information?");
    window.open(`https://wa.me/923330221141?text=${message}`, '_blank');
  };

  // Ensure video continues playing and looping
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    
    const timer = setTimeout(() => {
      const video = document.querySelector('video') as HTMLVideoElement;
      if (video) {
        const handleLoadedData = () => setVideoLoaded(true);
        const handleError = () => setVideoError(true);

        video.addEventListener('loadeddata', handleLoadedData);
        video.addEventListener('error', handleError);

        // Monitor video and restart if it stops unexpectedly
        intervalId = setInterval(() => {
          if (video.paused && !video.ended) {
            console.log('Video paused unexpectedly, restarting...');
            video.play().catch(console.error);
          }
        }, 1000);

        return () => {
          video.removeEventListener('loadeddata', handleLoadedData);
          video.removeEventListener('error', handleError);
          if (intervalId) clearInterval(intervalId);
        };
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  const categoryButtons = [
    { 
      label: "Hajj", 
      route: "/hajj",
      icon: Crown,
      features: [
        "Sacred Journey Packages",
        "Expert Guidance",
        "Government Authorized"
      ],
      gradient: "from-amber-500 to-yellow-600"
    },
    { 
      label: "Umrah", 
      route: "/umrah",
      icon: Star,
      features: [
        "Flexible Packages",
        "Premium Hotels",
        "24/7 Support"
      ],
      gradient: "from-emerald-500 to-teal-600"
    },
    { 
      label: "Visas", 
      route: "/VisaServices",
      icon: FileText,
      features: [
        "Fast Processing",
        "Multiple Countries",
        "High Success Rate"
      ],
      gradient: "from-blue-500 to-indigo-600"
    },
    { 
      label: "Tickets", 
      route: "/tickets",
      icon: Plane,
      features: [
        "Best Prices",
        "All Airlines",
        "Instant Booking"
      ],
      gradient: "from-purple-500 to-pink-600"
    },
    { 
      label: "Tours", 
      route: "/tours",
      icon: Globe,
      features: [
        "Amazing Destinations",
        "Customized Packages",
        "Expert Guides"
      ],
      gradient: "from-orange-500 to-red-600"
    },
    { 
      label: "Study Abroad", 
      route: "/student-visa",
      icon: GraduationCap,
      features: [
        "University Partnerships",
        "Visa Assistance",
        "Scholarship Guidance"
      ],
      gradient: "from-cyan-500 to-blue-600"
    }
  ];

  return (
    <>
      {/* Hero Section - Increased Height */}
      <section className="relative min-h-[80vh] max-h-[85vh] overflow-hidden">
        
        {/* Background Video - Continuous Loop */}
        {!videoError && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoadedData={() => setVideoLoaded(true)}
            onError={() => setVideoError(true)}
            onPause={(e) => {
              const video = e.target as HTMLVideoElement;
              if (!video.ended) {
                video.play().catch(console.error);
              }
            }}
            onEnded={(e) => {
              const video = e.target as HTMLVideoElement;
              video.currentTime = 0;
              video.play().catch(console.error);
            }}
            style={{
              objectPosition: 'center center',
              objectFit: 'cover'
            }}
          >
            <source src="/videos/hajj-bg.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}

        {/* Loading Indicator */}
        {!videoLoaded && !videoError && (
          <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-yellow-600 via-amber-600 to-orange-600 flex items-center justify-center">
            <div className="text-white text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-lg font-semibold">Loading...</p>
            </div>
          </div>
        )}

        {/* Fallback Background - Gradient */}
        {videoError && (
          <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-yellow-600 via-amber-600 to-orange-600"></div>
        )}

        {/* Enhanced Overlay with animated gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60"></div>
        
        {/* Animated mesh gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-yellow-600/20 via-transparent to-amber-600/10 animate-pulse-slow"></div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-400 rounded-full animate-float-slow opacity-60"></div>
          <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-amber-300 rounded-full animate-float-medium opacity-50"></div>
          <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-yellow-500 rounded-full animate-float-fast opacity-70"></div>
          <div className="absolute top-2/3 right-1/3 w-2 h-2 bg-orange-400 rounded-full animate-float-slow opacity-60"></div>
        </div>

        {/* Fixed Left Side Navigation Buttons */}
        <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
          <button
            onClick={handleContactClick}
            className="bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 text-gray-900 p-3 sm:p-4 rounded-full shadow-[0_0_30px_rgba(245,158,11,0.6)] hover:shadow-[0_0_50px_rgba(245,158,11,0.8)] transition-all duration-300 hover:scale-110 border-2 border-yellow-300/80 hover:border-yellow-200 group relative overflow-hidden animate-pulse-glow"
            title="Contact Us"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            <Phone className="w-5 h-5 sm:w-6 sm:h-6 relative z-10" />
          </button>
          <button
            onClick={handleWhatsAppClick}
            className="bg-gradient-to-r from-green-500 via-emerald-400 to-green-500 text-white p-3 sm:p-4 rounded-full shadow-[0_0_30px_rgba(34,197,94,0.6)] hover:shadow-[0_0_50px_rgba(34,197,94,0.8)] transition-all duration-300 hover:scale-110 border-2 border-green-300/80 hover:border-green-200 group relative overflow-hidden"
            title="WhatsApp Us"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 relative z-10" />
          </button>
        </div>

        {/* Foreground Content */}
        <div className="container mx-auto px-4 py-4 md:py-6 flex flex-col items-center justify-center h-full relative z-10">
          
          {/* Main Content - Enhanced Typography */}
          <div className="w-full text-center animate-fade-in-up">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-3 leading-tight">
              <span className="inline-block text-yellow-300 drop-shadow-[0_0_30px_rgba(253,224,71,0.9)] animate-text-glow">
                EXPLORE THE WORLD
              </span>
              <br />
              <span className="inline-block text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] mt-1">
                WITH FAITH
              </span>
              <br />
              <span className="inline-block bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent animate-gradient-x drop-shadow-[0_0_25px_rgba(251,191,36,0.9)] mt-1">
                & EXCELLENCE
              </span>
            </h1>

            {/* Category Navigation Cards - Enhanced Design */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-8 max-w-7xl mx-auto">
              {categoryButtons.map((category, index) => {
                const Icon = category.icon;
                return (
                  <div
                    key={index}
                    className="group bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-md rounded-xl p-4 sm:p-5 border-2 border-yellow-500/40 hover:border-yellow-400/70 transition-all duration-500 hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] hover:-translate-y-1 relative overflow-hidden animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {/* Animated background gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/10 to-amber-600/5 opacity-100 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Shine effect on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </div>

                    {/* Card Content */}
                    <div className="relative z-10 flex flex-col h-full">
                      {/* Icon with gradient background */}
                      <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 rounded-lg bg-gradient-to-br from-yellow-500 to-amber-600 p-2 shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-full h-full text-white" />
                      </div>

                      {/* Heading */}
                      <h3 className="text-sm sm:text-base font-black text-yellow-400 mb-3 drop-shadow-lg text-center group-hover:text-yellow-300 transition-colors">
                        {category.label}
                      </h3>
                      
                      {/* Features List - Single Line - Left Aligned */}
                      <ul className="space-y-1 sm:space-y-1.5 flex-1 mb-3 text-left">
                        {category.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center min-w-0 justify-start">
                            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500 mr-2 flex-shrink-0 group-hover:text-yellow-400 transition-colors" />
                            <span className="text-[10px] sm:text-xs text-gray-200 font-medium leading-tight truncate group-hover:text-white transition-colors block min-w-0 flex-1 text-left">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                      
                      {/* Button */}
                      <button
                        onClick={() => handleServiceClick(category.route)}
                        className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 hover:shadow-2xl text-white font-bold py-2 sm:py-2.5 px-3 sm:px-4 rounded-lg transition-all duration-300 hover:scale-105 flex items-center justify-center gap-1.5 text-xs sm:text-sm shadow-lg group/btn relative overflow-hidden"
                      >
                        <span className="relative z-10 whitespace-nowrap">Explore</span>
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 relative z-10 group-hover/btn:translate-x-0.5 transition-transform" />
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>


            {/* Compact Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 max-w-4xl mx-auto">
              {[
                { value: "20+", label: "Years Experience" },
                { value: "50K+", label: "Happy Travelers" },
                { value: "100%", label: "Satisfaction" },
                { value: "24/7", label: "Support" }
              ].map((stat, idx) => {
                return (
                  <div 
                    key={idx}
                    className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-lg p-2 sm:p-2.5 border border-white/30 shadow-lg hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:border-yellow-400/60 transition-all duration-300 hover:scale-105 group animate-fade-in-up"
                    style={{ animationDelay: `${idx * 0.1 + 0.6}s` }}
                  >
                    <div className="text-lg sm:text-xl md:text-2xl font-black text-yellow-300 drop-shadow-[0_0_15px_rgba(253,224,71,0.8)] mb-0.5 group-hover:text-yellow-200 transition-colors">{stat.value}</div>
                    <div className="text-[10px] sm:text-xs text-gray-200 font-medium group-hover:text-white transition-colors">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </section>

      {/* Enhanced Animation styles */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { 
          animation: fadeInUp 1s ease-out forwards; 
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up { 
          animation: slideUp 0.8s ease-out forwards;
          opacity: 0;
        }
        
        @keyframes pulse-slow {
          0%, 100% { 
            box-shadow: 0 0 30px rgba(245, 158, 11, 0.6), 0 0 60px rgba(245, 158, 11, 0.3);
          }
          50% { 
            box-shadow: 0 0 40px rgba(245, 158, 11, 0.8), 0 0 80px rgba(245, 158, 11, 0.5);
          }
        }
        .animate-pulse-slow { 
          animation: pulse-slow 3s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% { 
            box-shadow: 0 0 30px rgba(245, 158, 11, 0.6);
            transform: scale(1);
          }
          50% { 
            box-shadow: 0 0 50px rgba(245, 158, 11, 0.8);
            transform: scale(1.02);
          }
        }
        .animate-pulse-glow { 
          animation: pulse-glow 2s ease-in-out infinite;
        }

        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }

        @keyframes text-glow {
          0%, 100% { 
            filter: drop-shadow(0 0 30px rgba(253, 224, 71, 0.9));
          }
          50% { 
            filter: drop-shadow(0 0 50px rgba(253, 224, 71, 1));
          }
        }
        .animate-text-glow {
          animation: text-glow 2s ease-in-out infinite;
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-40px) translateX(-10px); }
          75% { transform: translateY(-20px) translateX(5px); }
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }

        @keyframes float-medium {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-30px) translateX(-15px); }
          50% { transform: translateY(-60px) translateX(15px); }
          75% { transform: translateY(-30px) translateX(-8px); }
        }
        .animate-float-medium {
          animation: float-medium 6s ease-in-out infinite;
        }

        @keyframes float-fast {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-25px) translateX(12px); }
          50% { transform: translateY(-50px) translateX(-12px); }
          75% { transform: translateY(-25px) translateX(6px); }
        }
        .animate-float-fast {
          animation: float-fast 4s ease-in-out infinite;
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default HeroSection;