import { Button } from "@/components/ui/button";
import { Crown, Star, CheckCircle, Users, Award, Shield, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const handleRegisterClick = () => {
    window.location.href = '/hajj';
  };

  const handleContactClick = () => {
    window.location.href = '/contact';
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'm interested in Hajj 2025 registration. Can you please provide more information?");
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

  return (
    <>
      {/* Hero Section - Optimized for Viewport */}
      <section className="relative min-h-[calc(100vh-120px)] md:min-h-[calc(100vh-140px)] overflow-hidden">
        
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
            className={`absolute inset-0 w-full h-full object-cover ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoadedData={() => setVideoLoaded(true)}
            onError={() => setVideoError(true)}
            onPause={(e) => {
              // Auto-restart if video gets paused
              const video = e.target as HTMLVideoElement;
              if (!video.ended) {
                video.play().catch(console.error);
              }
            }}
            onEnded={(e) => {
              // Ensure loop continues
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

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-yellow-600 via-amber-600 to-orange-600 opacity-20"></div>

        {/* Dark overlay for depth - Very transparent for better video visibility */}
        <div className="absolute inset-0 bg-black/15"></div>

        {/* Subtle Mesh Gradient Overlay - More transparent */}
        <div className="absolute inset-0 bg-gradient-to-tr from-yellow-600/5 via-transparent to-amber-600/3"></div>
        <div className="absolute inset-0 bg-gradient-to-bl from-orange-600/4 via-transparent to-yellow-700/5"></div>



        {/* Foreground Content */}
        <div className="container mx-auto px-4 py-8 md:py-12 flex flex-col lg:flex-row items-center justify-center min-h-[calc(100vh-120px)] md:min-h-[calc(100vh-140px)] relative z-10">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left mb-8 lg:mb-0 lg:pr-8 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 leading-tight">
              <span className="text-yellow-300 drop-shadow-[0_0_30px_rgba(253,224,71,0.8)] font-black tracking-tight">
                HAJJ 2025
              </span>
              <br />
              <span className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] font-bold">
                SACRED JOURNEY
              </span>
              <br />
              <span className="text-amber-300 animate-pulse drop-shadow-[0_0_25px_rgba(251,191,36,0.8)] font-black">
                AWAITS YOU
              </span>
            </h1>
            
            <p className="text-base md:text-lg lg:text-xl text-gray-200 mb-3 font-medium">
              Embark on the <span className="text-yellow-300 font-black">sacred journey</span> with <span className="text-yellow-300 font-black">AL IMDAD TRAVELS</span>
            </p>
            <p className="text-sm md:text-base text-gray-300 font-medium mb-6">
              Your trusted companion for over 15 years
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-6">
              <Button 
                variant="hero" 
                size="xl"
                onClick={handleRegisterClick}
                className="shadow-[0_0_30px_rgba(245,158,11,0.6)]"
              >
                <Crown className="w-5 h-5 mr-2" />
                Register Now for Hajj 2025
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                variant="outlineGolden" 
                size="xl"
                onClick={handleContactClick}
                className="text-white border-white hover:bg-white hover:text-yellow-600 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                <Phone className="w-5 h-5 mr-2" />
                Contact Us
              </Button>
            </div>

            {/* Quick Stats - Enhanced Premium Golden Glow */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center lg:text-left">
              <div className="bg-black/50 backdrop-blur-lg rounded-xl p-3 border border-yellow-400/40 shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] hover:border-yellow-400/60 transition-all duration-500 hover:scale-105 hover:-translate-y-1">
                <div className="text-2xl font-black text-yellow-300 drop-shadow-[0_0_20px_rgba(253,224,71,0.8)] animate-pulse">15+</div>
                <div className="text-xs text-gray-200 font-medium">Years Experience</div>
              </div>
              <div className="bg-black/50 backdrop-blur-lg rounded-xl p-3 border border-yellow-400/40 shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] hover:border-yellow-400/60 transition-all duration-500 hover:scale-105 hover:-translate-y-1">
                <div className="text-2xl font-black text-yellow-300 drop-shadow-[0_0_20px_rgba(253,224,71,0.8)] animate-pulse">10K+</div>
                <div className="text-xs text-gray-200 font-medium">Happy Pilgrims</div>
              </div>
              <div className="bg-black/50 backdrop-blur-lg rounded-xl p-3 border border-yellow-400/40 shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] hover:border-yellow-400/60 transition-all duration-500 hover:scale-105 hover:-translate-y-1">
                <div className="text-2xl font-black text-yellow-300 drop-shadow-[0_0_20px_rgba(253,224,71,0.8)] animate-pulse">100%</div>
                <div className="text-xs text-gray-200 font-medium">Satisfaction</div>
              </div>
              <div className="bg-black/50 backdrop-blur-lg rounded-xl p-3 border border-yellow-400/40 shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] hover:border-yellow-400/60 transition-all duration-500 hover:scale-105 hover:-translate-y-1">
                <div className="text-2xl font-black text-yellow-300 drop-shadow-[0_0_20px_rgba(253,224,71,0.8)] animate-pulse">24/7</div>
                <div className="text-xs text-gray-200 font-medium">Support</div>
              </div>
            </div>
          </div>

          {/* Right Content - Cards */}
          <div className="flex-1 max-w-2xl w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              
              {/* How to Register Card */}
              <div className="bg-black/50 backdrop-blur-2xl border-2 border-yellow-400/60 rounded-2xl p-3 shadow-[0_0_60px_rgba(255,193,7,0.4)] hover:shadow-[0_0_80px_rgba(255,193,7,0.6)] transition-all duration-500 transform hover:scale-105 hover:-translate-y-2">
                
                {/* Header */}
                <div className="text-center mb-3">
                  <h3 className="text-2xl font-black text-yellow-300">
                    HOW TO REGISTER
                  </h3>
                  <p className="text-xs text-yellow-200/80 mt-1">Follow these simple steps</p>
                </div>
                
                {/* Steps */}
                <div className="space-y-2 mb-3">
                  {[
                    { step: "1", text: "Visit alimdadtravels.com" },
                    { step: "2", text: "Click HAJJ 2025" },
                    { step: "3", text: "Fill details" },
                    { step: "4", text: "Submit & Start" }
                  ].map((item, i) => (
                    <div key={i} className="group">
                      <div className="flex items-center space-x-2 p-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 hover:border-yellow-400/40 transition-all duration-300">
                        <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.6)] group-hover:scale-110 transition-transform duration-300">
                          <span className="text-white text-xs font-black">
                            {item.step}
                          </span>
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-xs text-yellow-300">
                            {item.text}
                          </p>
                        </div>
                        <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <ArrowRight className="w-3 h-3 text-yellow-400" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* CTA Button */}
                <div className="text-center">
                  <Button 
                    variant="golden" 
                    size="sm" 
                    className="w-full font-bold text-xs py-2 shadow-[0_0_20px_rgba(245,158,11,0.6)] hover:shadow-[0_0_30px_rgba(245,158,11,0.8)] transform hover:scale-105 transition-all duration-300"
                    onClick={handleRegisterClick}
                  >
                    <Crown className="w-3 h-3 mr-1" />
                    Start Registration
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </div>

              {/* Why Choose AL IMDAD Card */}
              <div className="bg-black/50 backdrop-blur-2xl border-2 border-amber-400/60 rounded-2xl p-3 shadow-[0_0_60px_rgba(251,191,36,0.4)] hover:shadow-[0_0_80px_rgba(251,191,36,0.6)] transition-all duration-500 transform hover:scale-105 hover:-translate-y-2">
                
                {/* Header */}
                <div className="text-center mb-3">
                  <h3 className="text-2xl font-black text-amber-300">
                    WHY CHOOSE AL IMDAD?
                  </h3>
                </div>
                
                {/* Features */}
                <div className="space-y-2 mb-3">
                  {[
                    { icon: Award, text: "Expert planning" },
                    { icon: Users, text: "Multilingual guides" },
                    { icon: Shield, text: "Trusted service" },
                    { icon: Star, text: "5-star accommodations" }
                  ].map((item, i) => (
                    <div key={i} className="group">
                      <div className="flex items-center space-x-2 p-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 hover:border-amber-400/40 transition-all duration-300">
                        <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.6)] group-hover:scale-110 transition-transform duration-300">
                          <item.icon className="w-3 h-3 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-xs text-white">
                            {item.text}
                          </p>
                        </div>
                        <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <ArrowRight className="w-3 h-3 text-amber-400" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* CTA Button */}
                <div className="text-center">
                  <Button 
                    variant="golden" 
                    size="sm" 
                    className="w-full font-bold text-xs py-2 shadow-[0_0_20px_rgba(245,158,11,0.6)] hover:shadow-[0_0_30px_rgba(245,158,11,0.8)] transform hover:scale-105 transition-all duration-300"
                    onClick={handleContactClick}
                  >
                    <ArrowRight className="w-3 h-3 mr-1" />
                    Learn More
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </div>
            </div>

            {/* WhatsApp Quick Contact */}
            <div className="mt-6 text-center">
              <Button 
                variant="outlineGolden" 
                size="sm"
                onClick={handleWhatsAppClick}
                className="text-white border-white hover:bg-white hover:text-amber-600"
              >
                <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                WhatsApp Quick Contact
              </Button>
            </div>
          </div>

        </div>

        {/* Bottom decorative elements */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <div className="h-2 bg-gradient-to-r from-yellow-500 via-amber-400 via-orange-400 to-yellow-500"></div>
          <div className="h-px bg-white/30"></div>
        </div>
      </section>

      {/* Animation styles */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fadeInUp 1s ease-out forwards; }
      `}</style>
    </>
  );
};

export default HeroSection;
