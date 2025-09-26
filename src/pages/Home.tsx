import React from 'react';
import Hero from '../components/Hero';
import FeaturedIssue from '../components/FeaturedIssue';
import AboutPreview from '../components/AboutPreview';
import FeaturedArticles from '../components/FeaturedArticles';
import SubscribeBanner from '../components/SubscribeBanner';

const Home = () => {
  return (
    <main className="pt-20">
      <Hero />
      <FeaturedIssue />
      <AboutPreview />
      <FeaturedArticles />
      <SubscribeBanner />
    </main>
  );
};

export default Home;