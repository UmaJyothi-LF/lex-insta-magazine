import React from 'react';
import { Download, Share2, Bookmark, Clock } from 'lucide-react';

const CurrentIssue = () => {
  return (
    <main className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-charcoal dark:text-white mb-6">
            Current Issue
          </h1>
          <p className="text-xl text-charcoal/70 dark:text-white/70 mb-4">December 2025 Edition</p>
          <div className="flex items-center justify-center space-x-6 text-sm text-charcoal/60 dark:text-white/60">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>48 pages</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>Published Dec 15, 2025</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Flipbook Area */}
          <div className="lg:col-span-3">
            <div className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20">
              <div className="aspect-[4/3] bg-gradient-to-br from-frosted-gray to-white dark:from-charcoal/50 dark:to-charcoal/80 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-electric-teal/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <div className="w-16 h-16 bg-electric-teal rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-2xl">L</span>
                    </div>
                  </div>
                  <p className="text-charcoal/60 dark:text-white/60 text-xl font-semibold">
                    Interactive Magazine Experience
                  </p>
                  <p className="text-charcoal/40 dark:text-white/40 text-sm mt-2">
                    Full Heyzine flipbook integration
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-6">
                <button className="flex items-center space-x-2 bg-electric-teal text-white px-6 py-3 rounded-xl font-semibold hover:bg-electric-teal/90 transition-all duration-300">
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </button>
                <button className="flex items-center space-x-2 bg-white/80 dark:bg-charcoal/80 text-charcoal dark:text-white px-6 py-3 rounded-xl font-semibold hover:bg-white dark:hover:bg-charcoal/60 transition-all duration-300">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
                <button className="flex items-center space-x-2 bg-white/80 dark:bg-charcoal/80 text-charcoal dark:text-white px-6 py-3 rounded-xl font-semibold hover:bg-white dark:hover:bg-charcoal/60 transition-all duration-300">
                  <Bookmark className="w-4 h-4" />
                  <span>Save</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Issue Info */}
            <div className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-charcoal dark:text-white mb-4">
                This Issue
              </h3>
              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-semibold text-charcoal dark:text-white mb-1">Theme</h4>
                  <p className="text-charcoal/70 dark:text-white/70">Digital Renaissance</p>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal dark:text-white mb-1">Editor</h4>
                  <p className="text-charcoal/70 dark:text-white/70">Sarah Chen</p>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal dark:text-white mb-1">Contributors</h4>
                  <p className="text-charcoal/70 dark:text-white/70">12 Writers, 8 Visual Artists</p>
                </div>
              </div>
            </div>

            {/* Table of Contents */}
            <div className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-charcoal dark:text-white mb-4">
                Contents
              </h3>
              <div className="space-y-3 text-sm">
                <div className="group cursor-pointer">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-charcoal dark:text-white group-hover:text-electric-teal transition-colors">
                      Editor's Letter
                    </h4>
                    <span className="text-charcoal/60 dark:text-white/60">3</span>
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-charcoal dark:text-white group-hover:text-electric-teal transition-colors">
                      Digital Minimalism
                    </h4>
                    <span className="text-charcoal/60 dark:text-white/60">8</span>
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-charcoal dark:text-white group-hover:text-electric-teal transition-colors">
                      Visual Poetry
                    </h4>
                    <span className="text-charcoal/60 dark:text-white/60">16</span>
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-charcoal dark:text-white group-hover:text-electric-teal transition-colors">
                      Sustainable Design
                    </h4>
                    <span className="text-charcoal/60 dark:text-white/60">28</span>
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-charcoal dark:text-white group-hover:text-electric-teal transition-colors">
                      Future Collaborations
                    </h4>
                    <span className="text-charcoal/60 dark:text-white/60">36</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subscribe CTA */}
            <div className="bg-gradient-to-br from-electric-teal to-terracotta p-6 rounded-2xl text-center">
              <h3 className="text-xl font-bold text-white mb-2">
                Love this issue?
              </h3>
              <p className="text-white/90 text-sm mb-4">
                Subscribe to get every issue delivered monthly
              </p>
              <button className="w-full bg-white text-electric-teal font-semibold py-3 rounded-xl hover:bg-white/90 transition-colors">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CurrentIssue;