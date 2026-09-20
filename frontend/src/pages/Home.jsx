import React from 'react';
import { useNavigate } from 'react-router-dom';
import HomeHero from '../components/home/HomeHero';
import HomeFeatures from '../components/home/HomeFeatures';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container home-page">
      <HomeHero onNavigate={navigate} />
      <HomeFeatures />
    </div>
  );
};

export default Home;
