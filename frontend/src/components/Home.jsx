import React from 'react';
import { useNavigate } from 'react-router-dom';
import HomeHero from './home/HomeHero';
import HomeFeatures from './home/HomeFeatures';
import './Home.css';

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
