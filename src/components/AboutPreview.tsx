import React from 'react';
import { ArrowRight } from 'lucide-react';

const AboutPreview = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Editorial Photo Grid */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4 h-96">
            <div className="bg-gradient-to-br from-electric-teal/20 to-ui-blue/20 rounded-2xl"></div>
            <div className="bg-gradient-to-br from-terracotta/20 to-detail-gold/20 rounded-2xl mt-8"></div>
            <div className="bg-gradient-to-br from-ui-blue/20 to-electric-teal/20 rounded-2xl -mt-8"></div>
            <div className="bg-gradient-to-br from-detail-gold/20 to-terracotta/20 rounded-2xl"></div>
          </div>
          <div className="absolute inset-0 bg-white/10 dark:bg-charcoal/10 backdrop-blur-3xl rounded-3xl"></div>
        </div>

        {/* Editorial Text */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal dark:text-white">
            Crafting Stories That
            <span className="block bg-gradient-to-r from-electric-teal to-terracotta bg-clip-text text-transparent">
              Matter
            </span>
          </h2>
          
          <p className="text-lg text-charcoal/70 dark:text-white/70 leading-relaxed">
            Since our founding, Lex Insta has been at the forefront of digital storytelling, 
            combining compelling narratives with cutting-edge design. We believe in the power 
            of visual journalism to inspire, inform, and transform perspectives.
          </p>
          
          <p className="text-lg text-charcoal/70 dark:text-white/70 leading-relaxed">
            Our editorial team consists of award-winning writers, photographers, and designers 
            who share a passion for authentic storytelling and innovative presentation.
          </p>

          <button className="group inline-flex items-center space-x-2 bg-electric-teal text-white px-6 py-3 rounded-xl font-semibold hover:bg-electric-teal/90 transition-all duration-300 hover:scale-105">
            <span>Read Our Story</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;