import React, { useState } from 'react';
import { Calendar, Eye, Download, Filter } from 'lucide-react';

const PastIssues = () => {
  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const pastIssues = [
    {
      id: 1,
      title: "November 2025",
      theme: "Creative Futures",
      date: "Nov 2025",
      pages: 44,
      category: "culture",
      gradient: "from-electric-teal to-ui-blue"
    },
    {
      id: 2,
      title: "October 2025",
      theme: "Sustainable Creativity",
      date: "Oct 2025",
      pages: 48,
      category: "sustainability",
      gradient: "from-terracotta to-detail-gold"
    },
    {
      id: 3,
      title: "September 2025",
      theme: "Digital Narratives",
      date: "Sep 2025",
      pages: 52,
      category: "technology",
      gradient: "from-ui-blue to-electric-teal"
    },
    {
      id: 4,
      title: "August 2025",
      theme: "Visual Poetry",
      date: "Aug 2025",
      pages: 40,
      category: "art",
      gradient: "from-detail-gold to-terracotta"
    },
    {
      id: 5,
      title: "July 2025",
      theme: "Community Stories",
      date: "Jul 2025",
      pages: 46,
      category: "culture",
      gradient: "from-electric-teal to-terracotta"
    },
    {
      id: 6,
      title: "June 2025",
      theme: "Innovation & Design",
      date: "Jun 2025",
      pages: 50,
      category: "design",
      gradient: "from-ui-blue to-detail-gold"
    }
  ];

  return (
    <main className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-charcoal dark:text-white mb-6">
            Past Issues
          </h1>
          <p className="text-xl text-charcoal/70 dark:text-white/70 max-w-2xl mx-auto">
            Explore our archive of premium editorial content, visual stories, and curated insights
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12 justify-center items-center">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-charcoal/60 dark:text-white/60" />
            <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2 text-charcoal dark:text-white focus:outline-none focus:ring-2 focus:ring-electric-teal"
            >
              <option value="all">All Years</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
          </div>
          
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2 text-charcoal dark:text-white focus:outline-none focus:ring-2 focus:ring-electric-teal"
          >
            <option value="all">All Categories</option>
            <option value="culture">Culture</option>
            <option value="technology">Technology</option>
            <option value="design">Design</option>
            <option value="art">Art</option>
            <option value="sustainability">Sustainability</option>
          </select>
        </div>

        {/* Issues Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pastIssues.map((issue) => (
            <div
              key={issue.id}
              className="group bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              {/* Issue Cover */}
              <div className={`h-64 bg-gradient-to-br ${issue.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-2xl font-bold mb-2">{issue.title}</h3>
                    <p className="text-white/80">{issue.theme}</p>
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-charcoal/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-electric-teal text-white px-6 py-3 rounded-xl font-semibold hover:bg-electric-teal/90 transition-colors flex items-center space-x-2">
                    <Eye className="w-4 h-4" />
                    <span>Read Online</span>
                  </button>
                </div>
              </div>

              {/* Issue Info */}
              <div className="p-6">
                <div className="flex items-center justify-between text-sm text-charcoal/60 dark:text-white/60 mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{issue.date}</span>
                  </div>
                  <span>{issue.pages} pages</span>
                </div>

                <h3 className="text-xl font-bold text-charcoal dark:text-white mb-2 group-hover:text-electric-teal transition-colors">
                  {issue.theme}
                </h3>

                <div className="flex items-center justify-between">
                  <span className="text-xs bg-electric-teal/20 text-electric-teal px-2 py-1 rounded-full capitalize">
                    {issue.category}
                  </span>
                  <button className="text-charcoal/60 dark:text-white/60 hover:text-electric-teal transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-electric-teal text-white px-8 py-4 rounded-xl font-semibold hover:bg-electric-teal/90 transition-all duration-300 hover:scale-105">
            Load More Issues
          </button>
        </div>
      </section>

      {/* Featured Past Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal dark:text-white text-center mb-16">
          Highlights from the Archive
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-electric-teal/20 to-ui-blue/20 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-charcoal dark:text-white mb-4">
              Most Popular Issue
            </h3>
            <p className="text-charcoal/70 dark:text-white/70 mb-4">
              "Digital Narratives" - September 2025
            </p>
            <button className="bg-electric-teal text-white px-6 py-3 rounded-xl font-semibold hover:bg-electric-teal/90 transition-colors">
              Read Now
            </button>
          </div>
          
          <div className="bg-gradient-to-br from-terracotta/20 to-detail-gold/20 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-charcoal dark:text-white mb-4">
              Editor's Choice
            </h3>
            <p className="text-charcoal/70 dark:text-white/70 mb-4">
              "Visual Poetry" - August 2025
            </p>
            <button className="bg-terracotta text-white px-6 py-3 rounded-xl font-semibold hover:bg-terracotta/90 transition-colors">
              Discover
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PastIssues;