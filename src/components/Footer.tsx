import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-charcoal dark:bg-charcoal text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-electric-teal to-terracotta rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-electric-teal to-terracotta bg-clip-text text-transparent">
                Lex Insta
              </span>
            </Link>
            <p className="text-white/70 max-w-sm">
              Premium visual storytelling and editorial content for the modern reader. 
              Crafting narratives that inspire and inform.
            </p>
            <div className="flex space-x-4">
              <button className="w-10 h-10 bg-white/10 hover:bg-electric-teal transition-colors rounded-lg flex items-center justify-center group">
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
              <button className="w-10 h-10 bg-white/10 hover:bg-electric-teal transition-colors rounded-lg flex items-center justify-center group">
                <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
              <button className="w-10 h-10 bg-white/10 hover:bg-electric-teal transition-colors rounded-lg flex items-center justify-center group">
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
              <button className="w-10 h-10 bg-white/10 hover:bg-electric-teal transition-colors rounded-lg flex items-center justify-center group">
                <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <div className="space-y-3">
              <Link to="/current-issue" className="block text-white/70 hover:text-electric-teal transition-colors">
                Current Issue
              </Link>
              <Link to="/past-issues" className="block text-white/70 hover:text-electric-teal transition-colors">
                Past Issues
              </Link>
              <Link to="/about" className="block text-white/70 hover:text-electric-teal transition-colors">
                About Us
              </Link>
              <Link to="/subscribe" className="block text-white/70 hover:text-electric-teal transition-colors">
                Subscribe
              </Link>
              <a href="#" className="block text-white/70 hover:text-electric-teal transition-colors">
                Contact
              </a>
              <a href="#" className="block text-white/70 hover:text-electric-teal transition-colors">
                Careers
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Stay Connected</h3>
            <p className="text-white/70 mb-4">
              Get the latest issues and editorial updates delivered to your inbox.
            </p>
            <div className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-electric-teal focus:border-transparent"
                />
              </div>
              <button className="w-full bg-electric-teal hover:bg-electric-teal/90 text-white font-semibold py-3 rounded-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-white/50 text-sm">
            © 2025 Lex Insta. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;