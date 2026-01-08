import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const images = ["/picture.png", "/aiii.jpg", "/aii.jpg"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        
        body { margin: 0; font-family: 'Inter', sans-serif; }

        /* ---------------- HEADER ---------------- */
        .home-header {
          position: fixed; top: 0; left: 0; right: 0;
          display: flex; justify-content: space-between; align-items: center;
          padding: 18px 50px;
          background: #ffffff;
          backdrop-filter: blur(20px);
          z-index: 50;
          border-bottom: 1px solid rgba(0,0,0,0.07);
        }

        .logo { 
          font-size: 1.6em; 
          font-weight: 700; 
          color: #000;
        }

        .nav-links {
          display: flex; gap: 35px;
          position: absolute; left: 50%; transform: translateX(-50%);
        }

        .nav-links a {
          font-weight: 500;
          color: #111;
          text-decoration: none;
          font-size: 0.96rem;
          transition: color 0.2s ease;
        }

        .nav-links a:hover {
          color: #6B46FF;
        }

        /* Header Buttons */
        .auth-buttons { display: flex; gap: 12px; }

        .sign-in-btn {
          border: 1.5px solid #6B46FF;
          padding: 8px 20px;
          border-radius: 25px;
          color: #6B46FF;
          background: transparent;
          font-weight: 500;
          font-size: 0.9rem;
        }

        .sign-in-btn:hover {
          background: rgba(107,70,255,0.1);
        }

        .sign-up-btn {
          padding: 8px 20px;
          border-radius: 25px;
          background: linear-gradient(135deg, #7F56FF, #9D6DFF);
          color: #fff;
          font-weight: 500;
          border: none;
          font-size: 0.9rem;
          box-shadow: 0 4px 12px rgba(127,86,255,0.25);
        }

        .sign-up-btn:hover {
          transform: translateY(-2px);
        }

        /* ---------------- HERO SECTION ---------------- */
        .hero-section {
          position: relative; width: 100%; height: 100vh;
          overflow: hidden; margin-top: 70px;
          display: flex; align-items: center; justify-content: center;
        }

        .hero-image {
          position: absolute; width: 100%; height: 100%;
          object-fit: cover; opacity: 0; transform: scale(1.1);
          transition: opacity 2s ease-in-out, transform 5s ease-in-out;
        }

        .hero-image.active {
          opacity: 1; transform: scale(1);
        }

        .hero-text {
          position: relative; z-index: 10; text-align: center;
          max-width: 750px; padding: 0 20px; color: #fff;
          text-shadow: 0 6px 15px rgba(0,0,0,0.25);
        }

        .hero-text h1 {
          font-size: 3.6rem;
          font-weight: 800;
          letter-spacing: -1px;
          margin-bottom: 18px;
          line-height: 1.12;
          text-transform: capitalize;
        }

        .style-journey {
          background: linear-gradient(120deg, #00A3B8, #6D5DFB, #B47CFF);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 900;
        }

        .hero-text p {
          font-size: 1.15rem;
          color: rgba(255,255,255,0.92);
          margin-top: 10px;
          margin-bottom: 32px;
          line-height: 1.65;
          max-width: 680px;
          margin-left: auto; margin-right: auto;
        }

        /* ---------------- HERO BUTTONS ---------------- */
        .hero-buttons { display: flex; justify-content: center; gap: 18px; }

        .start-btn {
          background: linear-gradient(135deg, #7F56FF, #9D6DFF);
          color: #fff;
          padding: 12px 36px;
          font-size: 1rem;
          font-weight: 600;
          border-radius: 25px;
          border: none;
          box-shadow: 0 6px 20px rgba(127,86,255,0.35);
          transition: all 0.3s;
          text-decoration: none;
        }

        .start-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 26px rgba(127,86,255,0.45);
        }

        .explore-btn {
          background: #ffffffea;
          color: #333;
          padding: 12px 36px;
          font-size: 0.98rem;
          font-weight: 500;
          border-radius: 25px;
          border: 1.2px solid #ddd;
          text-decoration: none;
          transition: all 0.3s;
        }

        .explore-btn:hover {
          background: #fff;
          border-color: #ccc;
          transform: translateY(-2px);
        }

        /* Slider Indicators */
        .slider-indicators {
          position: absolute; bottom: 60px; width: 100%;
          display: flex; justify-content: center; gap: 12px; z-index: 10;
        }

        .indicator-line {
          height: 4px; width: 40px;
          border-radius: 2px;
          background-color: rgba(255,255,255,0.3);
          transition: all 0.4s; cursor: pointer;
        }

        .indicator-line.active {
          background-color: #00A3B8;
          width: 50px;
        }

        /* ---------------- FEATURES SECTION ---------------- */
        .features-section {
          padding: 60px 30px;
          background: #fff;
          text-align: center;
        }

        .features-header {
          max-width: 800px;
          margin: 0 auto 50px;
        }

        .features-main-title {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 8px;
          color: #111;
          letter-spacing: -0.5px;
          line-height: 1.1;
        }

        .features-sub-title {
          font-size: 2.2rem;
          font-weight: 300;
          margin-bottom: 20px;
          color: #666;
          letter-spacing: -0.3px;
        }

        .features-description {
          font-size: 1.1rem;
          color: #777;
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .feature-card {
          background: #fff;
          padding: 35px 25px;
          border-radius: 20px;
          box-shadow: 0 5px 25px rgba(0,0,0,0.08);
          transition: all 0.3s ease;
          border: 1px solid rgba(0,0,0,0.05);
          position: relative;
          overflow: hidden;
        }

        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(135deg, #7F56FF, #9D6DFF);
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.12);
        }

        .feature-icon {
          width: 70px;
          height: 70px;
          margin: 0 auto 20px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          background: linear-gradient(135deg, #7F56FF, #9D6DFF);
          color: white;
          box-shadow: 0 6px 15px rgba(127,86,255,0.25);
        }

        .feature-title {
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 15px;
          color: #111;
        }

        .feature-description {
          font-size: 0.95rem;
          color: #666;
          line-height: 1.6;
        }

        /* Feature-specific styling */
        .feature-card:nth-child(1)::before {
          background: linear-gradient(135deg, #00A3B8, #00C6FF);
        }

        .feature-card:nth-child(1) .feature-icon {
          background: linear-gradient(135deg, #00A3B8, #00C6FF);
        }

        .feature-card:nth-child(2)::before {
          background: linear-gradient(135deg, #00B894, #00D2A8);
        }

        .feature-card:nth-child(2) .feature-icon {
          background: linear-gradient(135deg, #00B894, #00D2A8);
        }

        .feature-card:nth-child(3)::before {
          background: linear-gradient(135deg, #6D5DFB, #8B7BFF);
        }

        .feature-card:nth-child(3) .feature-icon {
          background: linear-gradient(135deg, #6D5DFB, #8B7BFF);
        }
      `}</style>

      {/* ---------------- HEADER ---------------- */}
      <header className="home-header">
        <div className="logo">CLO-ASSISTANT</div>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#wardrobe">Wardrobe</a>
          <a href="#ai">AI Stylist</a>
        </nav>

        <div className="auth-buttons">
          <Link to="/login" className="sign-in-btn">Sign In</Link>
          <Link to="/register" className="sign-up-btn">Sign Up</Link>
        </div>
      </header>

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="hero-section">
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Slide ${i}`}
            className={`hero-image ${i === index ? "active" : ""}`}
          />
        ))}

        <div className="hero-text">
          <h1>
            Empowering Your <br />
            <span className="style-journey">Style Journey</span>
          </h1>

          <p>
            Manage your wardrobe, discover your style, and plan outfits effortlessly with sustainable fashion at heart.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="start-btn">Start Your Journey →</Link>
            <Link to="/features" className="explore-btn">Explore Platform</Link>
          </div>
        </div>

        {/* Indicators */}
        <div className="slider-indicators">
          {images.map((_, i) => (
            <div
              key={i}
              className={`indicator-line ${i === index ? "active" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </section>

      {/* ---------------- FEATURES SECTION ---------------- */}
      <section className="features-section">
        <div className="features-header">
          <h2 className="features-main-title">Everything You Need for</h2>
          <h3 className="features-sub-title">Effortless Style</h3>
          <p className="features-description">
            Our AI assistant helps you make the most of your wardrobe while promoting sustainability
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">👗</div>
            <h3 className="feature-title">Smart Outfit Planning</h3>
            <p className="feature-description">
              Get personalized outfit recommendations based on your style, occasion, and weather.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌱</div>
            <h3 className="feature-title">Sustainable Choices</h3>
            <p className="feature-description">
              Discover eco-friendly fashion tips and learn to build a conscious, lasting wardrobe.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3 className="feature-title">Wardrobe Optimization</h3>
            <p className="feature-description">
              Maximize your existing pieces with smart styling suggestions and gap analysis.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;