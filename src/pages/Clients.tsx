import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatBot from '@/components/ChatBot';
import { Users, Star, Heart, ThumbsUp, Play, Award, Globe, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Import Google Review Images
import r1 from '@/assets/r1.jpg';
import r2 from '@/assets/r2.jpg';
import r3 from '@/assets/r3.jpg';
import r4 from '@/assets/r4.jpg';
import r5 from '@/assets/r5.jpg';
import r6 from '@/assets/r6.jpg';
import r7 from '@/assets/r7.jpg';

const Clients = () => {
  const [imageLoaded, setImageLoaded] = useState<boolean[]>(new Array(7).fill(false));
  const [currentSlide, setCurrentSlide] = useState(0);

  const reviews = [
    { id: 1, image: r1 },
    { id: 2, image: r2 },
    { id: 3, image: r3 },
    { id: 4, image: r4 },
    { id: 5, image: r5 },
    { id: 6, image: r6 },
    { id: 7, image: r7 }
  ];

  const stats = [
    { number: "10,000+", label: "Happy Clients", icon: Users },
    { number: "50+", label: "Airlines", icon: TrendingUp },
    { number: "100+", label: "Hotels Worldwide", icon: Globe },
    { number: "4.9", label: "Average Rating", icon: Star }
  ];


  const handleImageLoad = (index: number) => {
    setImageLoaded(prev => {
      const newState = [...prev];
      newState[index] = true;
      return newState;
    });
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % (reviews.length - 2));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + (reviews.length - 2)) % (reviews.length - 2));
  };

  const handleContactClick = () => {
    window.location.href = '/contact';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-20 bg-gradient-to-br from-yellow-500 to-amber-600">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6">
              <Users className="w-6 h-6 mr-2 text-white" />
              <span className="text-white font-semibold">Client Testimonials</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              What Our <span className="text-yellow-200">Clients Say</span>
            </h1>
            <p className="text-xl text-yellow-100 max-w-3xl mx-auto">
              Real experiences from our satisfied customers who have trusted us with their travel needs.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-amber-700 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 border-2 border-yellow-400">
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-xl lg:text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
                  <div className="text-yellow-600 font-semibold text-xs">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gradient-to-br from-yellow-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-yellow-900 mb-4">
              Google <span className="text-yellow-600">Reviews</span>
            </h2>
            <p className="text-lg text-yellow-700 max-w-2xl mx-auto">
              Read authentic Google reviews from our satisfied customers sharing their travel experiences with AL IMDAD TRAVELS.
            </p>
          </div>

          {/* Google Reviews Slider */}
          <div className="relative max-w-6xl mx-auto">
            {/* Slider Container */}
            <div className="overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 33.333}%)` }}
              >
                {reviews.map((review, index) => (
                  <div key={index} className="w-1/3 flex-shrink-0 px-3">
                    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-yellow-200 overflow-hidden">
                      {/* Review Image Container */}
                      <div className="relative">
                        <div className="aspect-[9/16] bg-gray-100 overflow-hidden">
                          <img
                            src={review.image}
                            alt={`Google Review ${review.id}`}
                            className="w-full h-full object-cover"
                            onLoad={() => handleImageLoad(index)}
                          />
                          
                          {/* Loading Overlay */}
                          {!imageLoaded[index] && (
                            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                              <div className="text-center">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-600 mx-auto mb-2"></div>
                                <p className="text-sm text-gray-600">Loading...</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-center mt-8 space-x-4">
              <Button
                variant="outline"
                size="icon"
                className="bg-white/20 backdrop-blur-md border-white/40 text-gray-700 hover:bg-white hover:text-gray-900 shadow-lg"
                onClick={prevSlide}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>

              {/* Slide Indicators */}
              <div className="flex items-center space-x-2">
                {Array.from({ length: reviews.length - 2 }).map((_, index) => (
                  <button
                    key={index}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? 'bg-yellow-600 scale-125' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    onClick={() => setCurrentSlide(index)}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                className="bg-white/20 backdrop-blur-md border-white/40 text-gray-700 hover:bg-white hover:text-gray-900 shadow-lg"
                onClick={nextSlide}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-br from-yellow-500 to-amber-500 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Join Our Happy Customers
              </h3>
              <p className="text-lg text-yellow-100 mb-8 max-w-2xl mx-auto">
                Experience the same level of excellence and personalized service that our satisfied customers have enjoyed.
              </p>
              <Button
                onClick={handleContactClick}
                variant="white"
                size="lg"
                className="font-bold px-8 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Users className="w-5 h-5 mr-2" />
                Start Your Journey
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatBot />
    </div>
  );
};

export default Clients;
