import React from 'react';
import { Users, Award, Globe, Heart } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: "Sarah Chen",
      role: "Editor-in-Chief",
      bio: "Award-winning journalist with 15+ years in digital media",
      gradient: "from-electric-teal to-ui-blue"
    },
    {
      name: "Marcus Rodriguez",
      role: "Visual Director",
      bio: "Creative director specializing in editorial design",
      gradient: "from-terracotta to-detail-gold"
    },
    {
      name: "Elena Vasquez",
      role: "Senior Writer",
      bio: "Cultural critic and narrative storytelling expert",
      gradient: "from-ui-blue to-electric-teal"
    },
    {
      name: "David Kim",
      role: "Design Lead",
      bio: "UX designer passionate about sustainable design",
      gradient: "from-detail-gold to-terracotta"
    }
  ];

  return (
    <main className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-charcoal dark:text-white mb-6">
            About Lex Insta
          </h1>
          <p className="text-xl text-charcoal/70 dark:text-white/70 max-w-3xl mx-auto leading-relaxed">
            We're a team of storytellers, designers, and visionaries dedicated to creating 
            premium editorial experiences that inspire, inform, and transform perspectives.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal dark:text-white mb-6">
              Our Story
            </h2>
            <div className="space-y-6 text-lg text-charcoal/70 dark:text-white/70 leading-relaxed">
              <p>
                Founded in 2020, Lex Insta emerged from a simple belief: that digital storytelling 
                could be both beautiful and meaningful. Our founders, coming from backgrounds in 
                journalism, design, and technology, saw an opportunity to create something different.
              </p>
              <p>
                What started as a small quarterly publication has grown into a monthly magazine 
                that reaches thousands of readers worldwide. We've maintained our commitment to 
                quality over quantity, choosing to craft each issue with meticulous attention to 
                detail rather than rushing to market.
              </p>
              <p>
                Today, Lex Insta stands as a testament to the power of thoughtful editorial curation, 
                innovative design, and authentic storytelling in the digital age.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 h-96">
            <div className="bg-gradient-to-br from-electric-teal/30 to-ui-blue/30 rounded-2xl"></div>
            <div className="bg-gradient-to-br from-terracotta/30 to-detail-gold/30 rounded-2xl mt-8"></div>
            <div className="bg-gradient-to-br from-ui-blue/30 to-electric-teal/30 rounded-2xl -mt-8"></div>
            <div className="bg-gradient-to-br from-detail-gold/30 to-terracotta/30 rounded-2xl"></div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal dark:text-white text-center mb-16">
          Our Values
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center group">
            <div className="w-16 h-16 bg-electric-teal/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-electric-teal/30 transition-colors">
              <Award className="w-8 h-8 text-electric-teal" />
            </div>
            <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3">Excellence</h3>
            <p className="text-charcoal/70 dark:text-white/70">
              We pursue the highest standards in every story, design, and interaction.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-16 h-16 bg-terracotta/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-terracotta/30 transition-colors">
              <Heart className="w-8 h-8 text-terracotta" />
            </div>
            <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3">Authenticity</h3>
            <p className="text-charcoal/70 dark:text-white/70">
              Every piece reflects genuine perspectives and honest storytelling.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-16 h-16 bg-ui-blue/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-ui-blue/30 transition-colors">
              <Users className="w-8 h-8 text-ui-blue" />
            </div>
            <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3">Community</h3>
            <p className="text-charcoal/70 dark:text-white/70">
              We foster connections between readers, writers, and creative minds.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-16 h-16 bg-detail-gold/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-detail-gold/30 transition-colors">
              <Globe className="w-8 h-8 text-detail-gold" />
            </div>
            <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3">Impact</h3>
            <p className="text-charcoal/70 dark:text-white/70">
              Our work aims to inspire positive change and meaningful dialogue.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal dark:text-white text-center mb-16">
          Editorial Team
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="group">
              <div className="relative mb-6">
                <div className={`w-48 h-48 bg-gradient-to-br ${member.gradient} rounded-2xl mx-auto mb-4 group-hover:scale-105 transition-transform duration-300`}>
                  <div className="absolute inset-0 bg-white/20 backdrop-blur-3xl rounded-2xl"></div>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-xl font-bold text-charcoal dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-electric-teal font-medium mb-3">{member.role}</p>
                <p className="text-sm text-charcoal/70 dark:text-white/70">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-electric-teal to-terracotta rounded-3xl p-12 text-center">
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Join Our Journey
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Be part of our community of readers, writers, and creative thinkers 
              shaping the future of digital storytelling.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-electric-teal px-8 py-4 rounded-xl font-semibold hover:bg-white/90 transition-colors">
                Subscribe Now
              </button>
              <button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/30 transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;