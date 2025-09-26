import React, { useState } from 'react';
import { Check, Star, Gift, Clock, Download, Users } from 'lucide-react';

const Subscribe = () => {
  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for casual readers',
      features: [
        'Access to select articles',
        'Monthly newsletter',
        'Basic reader features',
        'Community access'
      ],
      gradient: 'from-frosted-gray to-white',
      textColor: 'text-charcoal',
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium',
      price: { monthly: 9, yearly: 89 },
      description: 'Full access to all content',
      features: [
        'All issues and articles',
        'PDF downloads',
        'Early access to new issues',
        'Exclusive subscriber content',
        'Audio narration',
        'Priority support'
      ],
      gradient: 'from-electric-teal to-ui-blue',
      textColor: 'text-white',
      popular: true
    },
    {
      id: 'student',
      name: 'Student',
      price: { monthly: 5, yearly: 49 },
      description: 'Special pricing for students',
      features: [
        'All premium features',
        '50% student discount',
        'Educational resources',
        'Student community access',
        'Career guidance content'
      ],
      gradient: 'from-terracotta to-detail-gold',
      textColor: 'text-white',
      popular: false
    }
  ];

  const testimonials = [
    {
      name: "Alex Thompson",
      role: "Design Director",
      quote: "Lex Insta consistently delivers insights that shape my creative process.",
      rating: 5
    },
    {
      name: "Maria Garcia",
      role: "Freelance Writer",
      quote: "The quality of editorial content is unmatched. Worth every penny.",
      rating: 5
    },
    {
      name: "James Liu",
      role: "Student",
      quote: "The student plan made premium content accessible during my studies.",
      rating: 5
    }
  ];

  return (
    <main className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="mb-8">
          <div className="inline-flex items-center space-x-1 bg-detail-gold/20 px-4 py-2 rounded-full mb-6">
            <Gift className="w-4 h-4 text-detail-gold" />
            <span className="text-detail-gold font-medium text-sm">Limited Time: 30% off yearly plans</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-charcoal dark:text-white mb-6">
            Subscribe to
            <span className="block bg-gradient-to-r from-electric-teal to-terracotta bg-clip-text text-transparent">
              Lex Insta
            </span>
          </h1>
          
          <p className="text-xl text-charcoal/70 dark:text-white/70 max-w-2xl mx-auto">
            Join thousands of readers who trust us for premium editorial content, 
            visual stories, and curated insights delivered monthly.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center space-x-4 mb-12">
          <span className={`font-medium ${billingCycle === 'monthly' ? 'text-electric-teal' : 'text-charcoal/60 dark:text-white/60'}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className={`relative w-14 h-8 rounded-full transition-colors duration-200 ${
              billingCycle === 'yearly' ? 'bg-electric-teal' : 'bg-charcoal/20 dark:bg-white/20'
            }`}
          >
            <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-200 ${
              billingCycle === 'yearly' ? 'translate-x-7' : 'translate-x-1'
            }`}></div>
          </button>
          <span className={`font-medium ${billingCycle === 'yearly' ? 'text-electric-teal' : 'text-charcoal/60 dark:text-white/60'}`}>
            Yearly
            <span className="ml-1 text-xs bg-detail-gold/20 text-detail-gold px-2 py-1 rounded-full">Save 20%</span>
          </span>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 transition-all duration-500 hover:scale-105 ${
                plan.popular 
                  ? 'ring-2 ring-electric-teal shadow-2xl shadow-electric-teal/20' 
                  : 'bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm border border-white/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-electric-teal text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className={`h-full bg-gradient-to-br ${plan.gradient} rounded-2xl p-8 ${plan.textColor}`}>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className={`text-sm ${plan.textColor === 'text-white' ? 'text-white/80' : 'text-charcoal/70'} mb-6`}>
                    {plan.description}
                  </p>
                  
                  <div className="mb-6">
                    <span className="text-5xl font-bold">
                      ${plan.price[billingCycle]}
                    </span>
                    <span className={`text-lg ${plan.textColor === 'text-white' ? 'text-white/80' : 'text-charcoal/60'}`}>
                      {billingCycle === 'monthly' ? '/mo' : '/year'}
                    </span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <Check className={`w-5 h-5 ${plan.textColor === 'text-white' ? 'text-white' : 'text-electric-teal'} flex-shrink-0`} />
                      <span className={`${plan.textColor === 'text-white' ? 'text-white/90' : 'text-charcoal/80'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-white text-electric-teal hover:bg-white/90'
                      : plan.id === 'basic'
                      ? 'bg-electric-teal text-white hover:bg-electric-teal/90'
                      : 'bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30'
                  } ${selectedPlan === plan.id ? 'scale-105 shadow-lg' : ''}`}
                >
                  {plan.id === 'basic' ? 'Get Started Free' : `Choose ${plan.name}`}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal dark:text-white text-center mb-16">
          What's Included
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center group">
            <div className="w-16 h-16 bg-electric-teal/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-electric-teal/30 transition-colors">
              <Download className="w-8 h-8 text-electric-teal" />
            </div>
            <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3">Offline Reading</h3>
            <p className="text-charcoal/70 dark:text-white/70">
              Download PDFs and read anywhere, anytime, even without internet.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-16 h-16 bg-terracotta/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-terracotta/30 transition-colors">
              <Clock className="w-8 h-8 text-terracotta" />
            </div>
            <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3">Early Access</h3>
            <p className="text-charcoal/70 dark:text-white/70">
              Get new issues 48 hours before they're available to everyone else.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-16 h-16 bg-ui-blue/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-ui-blue/30 transition-colors">
              <Users className="w-8 h-8 text-ui-blue" />
            </div>
            <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3">Community</h3>
            <p className="text-charcoal/70 dark:text-white/70">
              Join exclusive discussions with fellow readers and contributors.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-16 h-16 bg-detail-gold/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-detail-gold/30 transition-colors">
              <Star className="w-8 h-8 text-detail-gold" />
            </div>
            <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3">Premium Content</h3>
            <p className="text-charcoal/70 dark:text-white/70">
              Access exclusive interviews, behind-the-scenes content, and more.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal dark:text-white text-center mb-16">
          What Readers Say
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-detail-gold fill-current" />
                ))}
              </div>
              
              <p className="text-charcoal/80 dark:text-white/80 mb-6 italic">
                "{testimonial.quote}"
              </p>
              
              <div>
                <p className="font-semibold text-charcoal dark:text-white">
                  {testimonial.name}
                </p>
                <p className="text-sm text-charcoal/60 dark:text-white/60">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-charcoal dark:text-white text-center mb-16">
          Frequently Asked Questions
        </h2>
        
        <div className="space-y-6">
          <div className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3">
              Can I cancel my subscription anytime?
            </h3>
            <p className="text-charcoal/70 dark:text-white/70">
              Yes, you can cancel your subscription at any time. You'll continue to have access 
              until the end of your current billing period.
            </p>
          </div>
          
          <div className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3">
              Do you offer a free trial?
            </h3>
            <p className="text-charcoal/70 dark:text-white/70">
              Our Basic plan is completely free and includes access to select articles. 
              Premium subscribers get a 7-day free trial with full access.
            </p>
          </div>
          
          <div className="bg-white/60 dark:bg-charcoal/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3">
              What formats are available for reading?
            </h3>
            <p className="text-charcoal/70 dark:text-white/70">
              Issues are available as interactive flipbooks online and downloadable PDFs 
              for offline reading. We also offer audio narration for premium subscribers.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Subscribe;