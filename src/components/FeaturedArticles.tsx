import React from 'react';
import { ArrowRight, Calendar, User } from 'lucide-react';

const FeaturedArticles = () => {
  const articles = [
    {
      id: 1,
      title: "The Art of Digital Minimalism",
      excerpt: "Exploring how less can truly become more in our hyperconnected world.",
      author: "Sarah Chen",
      date: "Dec 15, 2025",
      category: "Design",
      readTime: "5 min read",
      gradient: "from-electric-teal to-ui-blue"
    },
    {
      id: 2,
      title: "Visual Storytelling Renaissance",
      excerpt: "How modern creators are revolutionizing narrative through innovative visual techniques.",
      author: "Marcus Rodriguez",
      date: "Dec 12, 2025",
      category: "Culture",
      readTime: "8 min read",
      gradient: "from-terracotta to-detail-gold"
    },
    {
      id: 3,
      title: "The Future of Creative Collaboration",
      excerpt: "Examining how technology enables new forms of artistic partnership and co-creation.",
      author: "Elena Vasquez",
      date: "Dec 10, 2025",
      category: "Technology",
      readTime: "6 min read",
      gradient: "from-ui-blue to-electric-teal"
    },
    {
      id: 4,
      title: "Sustainable Design Practices",
      excerpt: "Leading designers share insights on creating beautiful, environmentally conscious work.",
      author: "David Kim",
      date: "Dec 8, 2025",
      category: "Sustainability",
      readTime: "7 min read",
      gradient: "from-detail-gold to-terracotta"
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-bold text-charcoal dark:text-white mb-4">
          Featured Articles
        </h2>
        <p className="text-xl text-charcoal/70 dark:text-white/70 max-w-2xl mx-auto">
          Curated insights from our editorial team and contributing writers
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {articles.map((article) => (
          <div
            key={article.id}
            className="group bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
          >
            {/* Article Image Placeholder */}
            <div className={`h-48 bg-gradient-to-br ${article.gradient} relative overflow-hidden`}>
              <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl"></div>
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 dark:bg-charcoal/90 text-charcoal dark:text-white px-3 py-1 rounded-full text-sm font-medium">
                  {article.category}
                </span>
              </div>
            </div>

            {/* Article Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3 group-hover:text-electric-teal transition-colors">
                {article.title}
              </h3>
              
              <p className="text-charcoal/70 dark:text-white/70 text-sm mb-4 line-clamp-3">
                {article.excerpt}
              </p>

              {/* Article Meta */}
              <div className="flex items-center justify-between text-xs text-charcoal/60 dark:text-white/60 mb-4">
                <div className="flex items-center space-x-1">
                  <User className="w-3 h-3" />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>{article.date}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-electric-teal font-medium">
                  {article.readTime}
                </span>
                <button className="group/btn flex items-center space-x-1 text-electric-teal hover:text-ui-blue transition-colors">
                  <span className="text-sm font-medium">Read More</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All Articles Button */}
      <div className="text-center mt-12">
        <button className="group inline-flex items-center space-x-2 bg-gradient-to-r from-electric-teal to-ui-blue text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-electric-teal/25">
          <span>View All Articles</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
};

export default FeaturedArticles;