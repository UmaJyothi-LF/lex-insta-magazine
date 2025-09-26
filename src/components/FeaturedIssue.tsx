import React from 'react';
import { Download, Maximize2, ExternalLink, ZoomIn, Volume2, ArrowLeft, ArrowRight } from 'lucide-react';

const FeaturedIssue = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-bold text-charcoal dark:text-white mb-4">
          Featured Issue
        </h2>
        <p className="text-xl text-charcoal/70 dark:text-white/70 max-w-2xl mx-auto">
          Explore our latest curated collection of stories, insights, and visual narratives
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Flipbook Container */}
        <div className="lg:col-span-2">
          <div className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20">
            {/* Flipbook Toolbar */}
            <div className="bg-charcoal dark:bg-white/10 rounded-xl p-4 mb-4 flex items-center justify-between">
              <div className="text-white dark:text-white/90 font-semibold">
                Current Issue - December 2025
              </div>
              <div className="text-white/70 dark:text-white/60 text-sm">
                Page 1 of 48
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                  <Download className="w-4 h-4 text-white" />
                </button>
                <button className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                  <Maximize2 className="w-4 h-4 text-white" />
                </button>
                <button className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                  <ExternalLink className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Flipbook Viewer Placeholder */}
            <div className="relative aspect-[4/3] bg-gradient-to-br from-frosted-gray to-white dark:from-charcoal/50 dark:to-charcoal/80 rounded-xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-electric-teal/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <div className="w-12 h-12 bg-electric-teal rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xl">L</span>
                    </div>
                  </div>
                  <p className="text-charcoal/60 dark:text-white/60 text-lg">
                    Interactive Flipbook Viewer
                  </p>
                  <p className="text-charcoal/40 dark:text-white/40 text-sm mt-2">
                    Heyzine embed will be placed here
                  </p>
                </div>
              </div>

              {/* Floating Controls */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center space-x-2 bg-white/90 dark:bg-charcoal/90 backdrop-blur-sm rounded-full px-4 py-2">
                <button className="p-2 hover:bg-electric-teal/20 rounded-full transition-colors">
                  <ArrowLeft className="w-4 h-4 text-charcoal dark:text-white" />
                </button>
                <button className="p-2 hover:bg-electric-teal/20 rounded-full transition-colors">
                  <ZoomIn className="w-4 h-4 text-charcoal dark:text-white" />
                </button>
                <button className="p-2 hover:bg-electric-teal/20 rounded-full transition-colors">
                  <Volume2 className="w-4 h-4 text-charcoal dark:text-white" />
                </button>
                <button className="p-2 hover:bg-electric-teal/20 rounded-full transition-colors">
                  <ArrowRight className="w-4 h-4 text-charcoal dark:text-white" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button className="flex-1 bg-charcoal dark:bg-white text-white dark:text-charcoal px-6 py-3 rounded-xl font-semibold hover:bg-charcoal/90 dark:hover:bg-white/90 transition-all duration-300 hover:scale-105">
                Read Full Issue
              </button>
              <button className="flex-1 bg-white dark:bg-charcoal/50 text-charcoal dark:text-white border border-charcoal/20 dark:border-white/20 px-6 py-3 rounded-xl font-semibold hover:bg-frosted-gray dark:hover:bg-charcoal/70 transition-all duration-300 hover:scale-105">
                Download PDF
              </button>
              <button className="flex-1 bg-gradient-to-r from-detail-gold to-terracotta text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-detail-gold/25">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Editorial Preview */}
        <div className="space-y-6">
          <div className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h3 className="text-2xl font-bold text-charcoal dark:text-white mb-4">
              This Issue
            </h3>
            <div className="space-y-4">
              <div className="group">
                <h4 className="font-semibold text-charcoal dark:text-white group-hover:text-electric-teal transition-colors cursor-pointer">
                  The Future of Digital Narratives
                </h4>
                <p className="text-sm text-charcoal/70 dark:text-white/70 mt-1">
                  Exploring how technology reshapes storytelling in the modern era.
                </p>
              </div>
              <div className="group">
                <h4 className="font-semibold text-charcoal dark:text-white group-hover:text-electric-teal transition-colors cursor-pointer">
                  Visual Poetry in Motion
                </h4>
                <p className="text-sm text-charcoal/70 dark:text-white/70 mt-1">
                  An intimate look at contemporary visual artists pushing boundaries.
                </p>
              </div>
              <div className="group">
                <h4 className="font-semibold text-charcoal dark:text-white group-hover:text-electric-teal transition-colors cursor-pointer">
                  Sustainable Creative Practices
                </h4>
                <p className="text-sm text-charcoal/70 dark:text-white/70 mt-1">
                  How creators are embracing environmental consciousness.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h3 className="text-2xl font-bold text-charcoal dark:text-white mb-4">
              Contributors
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-electric-teal to-ui-blue rounded-full"></div>
                <div>
                  <p className="font-semibold text-charcoal dark:text-white">Sarah Chen</p>
                  <p className="text-xs text-charcoal/60 dark:text-white/60">Editor-in-Chief</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-terracotta to-detail-gold rounded-full"></div>
                <div>
                  <p className="font-semibold text-charcoal dark:text-white">Marcus Rodriguez</p>
                  <p className="text-xs text-charcoal/60 dark:text-white/60">Visual Director</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-ui-blue to-electric-teal rounded-full"></div>
                <div>
                  <p className="font-semibold text-charcoal dark:text-white">Elena Vasquez</p>
                  <p className="text-xs text-charcoal/60 dark:text-white/60">Feature Writer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedIssue;