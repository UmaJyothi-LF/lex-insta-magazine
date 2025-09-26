import React from 'react';
import { Mail, Star } from 'lucide-react';

const SubscribeBanner = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-electric-teal via-ui-blue to-terracotta p-12 text-center">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <div className="flex items-center space-x-1">
              <Star className="w-5 h-5 text-detail-gold fill-current" />
              <Star className="w-5 h-5 text-detail-gold fill-current" />
              <Star className="w-5 h-5 text-detail-gold fill-current" />
              <Star className="w-5 h-5 text-detail-gold fill-current" />
              <Star className="w-5 h-5 text-detail-gold fill-current" />
            </div>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Stay Updated.
            <span className="block">Never Miss an Issue.</span>
          </h2>
          
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of readers who trust Lex Insta for premium insights, 
            visual stories, and curated content delivered monthly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto mb-8">
            <div className="relative flex-1 w-full sm:w-auto">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-charcoal/60" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/90 backdrop-blur-sm border border-white/20 text-charcoal placeholder-charcoal/60 focus:outline-none focus:ring-2 focus:ring-detail-gold focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-8 py-4 bg-detail-gold text-charcoal font-semibold rounded-xl hover:bg-detail-gold/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-detail-gold/25">
              <span className="flex items-center space-x-2">
                <span>Subscribe Premium</span>
                <span className="text-xs bg-charcoal/20 px-2 py-1 rounded-full">$9/mo</span>
              </span>
            </button>
            
            <button className="group px-8 py-4 bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl hover:bg-white/30 transition-all duration-300 hover:scale-105">
              Free Newsletter
            </button>
          </div>

          <p className="text-sm text-white/70 mt-6">
            No spam, unsubscribe anytime. Premium subscribers get early access and exclusive content.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SubscribeBanner;