// src/pages/LandingPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>ClimateRisk Dashboard</h1>
          <p className="hero-subtitle">
            Personalized weather probability analysis using NASA Earth observation data
          </p>
          <button 
            className="cta-button"
            onClick={() => navigate('/dashboard')}
          >
            Launch Dashboard
          </button>
        </div>
      </section>

      <section className="features-section">
        <h2>What You Can Analyze</h2>
        <div className="features-grid">
          <FeatureCard 
            icon="🌡️"
            title="Temperature Probability"
            description="Likelihood of extreme heat or cold conditions based on historical data"
          />
          <FeatureCard 
            icon="🌧️"
            title="Precipitation Forecast"
            description="Rain and snow probability analysis for any location and date"
          />
          <FeatureCard 
            icon="💨"
            title="Wind Speed Analysis"
            description="Probability of windy conditions exceeding your thresholds"
          />
          <FeatureCard 
            icon="📊"
            title="Data Export"
            description="Download customized climate reports in multiple formats"
          />
        </div>
      </section>

      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Select Location</h3>
            <p>Use map, search, or coordinates to choose your area</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Choose Parameters</h3>
            <p>Select weather variables and set your thresholds</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Get Analysis</h3>
            <p>Receive probability charts and risk assessments</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Export Data</h3>
            <p>Download your customized climate report</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default LandingPage;