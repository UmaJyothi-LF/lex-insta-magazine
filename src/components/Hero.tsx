import React, { useEffect, useState } from 'react';
import { ChevronDown, Play, Download, UserPlus } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-electric-teal/20 via-warm-white to-terracotta/20 dark:from-electric-teal/10 dark:via-charcoal dark:to-terracotta/10"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-electric-teal/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-terracotta/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Headline */}
        <div className={`transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-charcoal dark:text-white mb-6 leading-none">
            <span className="block bg-gradient-to-r from-electric-teal via-ui-blue to-terracotta bg-clip-text text-transparent">
              Lex Insta
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <div className={`transform transition-all duration-1000 delay-300 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          <p className="text-xl md:text-2xl text-charcoal/80 dark:text-white/80 mb-4 max-w-3xl mx-auto font-light">
            Unveiling Stories for the New Era
          </p>
          <p className="text-lg md:text-xl text-charcoal/60 dark:text-white/60 mb-12 max-w-2xl mx-auto">
            Premium insight, visual journeys, crafted for thinkers
          </p>
        </div>

        {/* CTA Buttons */}
        <div className={`transform transition-all duration-1000 delay-600 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group px-8 py-4 bg-electric-teal text-white rounded-2xl font-semibold hover:bg-electric-teal/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-electric-teal/25 flex items-center space-x-2">
              <Play className="w-5 h-5" />
              <span>Read Issue</span>
            </button>
            
            <button className="group px-8 py-4 bg-white/20 dark:bg-white/10 backdrop-blur-sm border border-white/30 text-charcoal dark:text-white rounded-2xl font-semibold hover:bg-white/30 dark:hover:bg-white/20 transition-all duration-300 hover:scale-105 flex items-center space-x-2">
              <Download className="w-5 h-5" />
              <span>Download PDF</span>
            </button>
            
            <button className="group px-8 py-4 bg-gradient-to-r from-terracotta to-detail-gold text-white rounded-2xl font-semibold hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-terracotta/25 flex items-center space-x-2">
              <UserPlus className="w-5 h-5" />
              <span>Subscribe</span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          <div className="animate-bounce">
            <ChevronDown className="w-6 h-6 text-charcoal/60 dark:text-white/60" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;