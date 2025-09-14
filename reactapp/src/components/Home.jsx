import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="homepage">
      <section className="hero">
        <div className="hero-background">
          <div className="hero-shapes">
            <div className="hero-shape shape-1"></div>
            <div className="hero-shape shape-2"></div>
            <div className="hero-shape shape-3"></div>
          </div>
        </div>
        
        <div className="hero-content">
          <div className="hero-badge">
            <span>🎆 #1 Resume Builder Platform</span>
          </div>
          <h1 className="hero-title">
            Land Your <span className="gradient-text">Dream Job</span><br/>
            with AI-Powered Resumes
          </h1>
          <p className="hero-description">
            Join over 50,000 professionals who've successfully landed interviews at top companies.
            Create ATS-optimized resumes that get noticed by recruiters.
          </p>
          
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Success Stories</div>
            </div>
            <div className="stat">
              <div className="stat-number">95%</div>
              <div className="stat-label">Interview Rate</div>
            </div>
            <div className="stat">
              <div className="stat-number">2M+</div>
              <div className="stat-label">Downloads</div>
            </div>
          </div>
          
          <div className="hero-actions">
            <Link to="/signup" className="btn-primary">
              <span>Start Building Free</span>
              <svg className="btn-icon" viewBox="0 0 24 24">
                <path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"/>
              </svg>
            </Link>
            <Link to="/login" className="btn-secondary">
              <svg className="btn-icon" viewBox="0 0 24 24">
                <path d="M8,5.14V19.14L19,12.14L8,5.14Z"/>
              </svg>
              <span>Watch Demo</span>
            </Link>
          </div>
          
          <div className="trust-indicators">
            <p>Trusted by professionals at</p>
            <div className="company-logos">
              <div className="company-logo">Google</div>
              <div className="company-logo">Microsoft</div>
              <div className="company-logo">Amazon</div>
              <div className="company-logo">Apple</div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="features">
        <div className="section-header">
          <h2>Why Choose ResumeForge?</h2>
          <p>Everything you need to create a winning resume</p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24">
                <path d="M9,22A1,1 0 0,1 8,21V18H4A2,2 0 0,1 2,16V4C2,2.89 2.9,2 4,2H20A2,2 0 0,1 22,4V16A2,2 0 0,1 20,18H13.9L10.2,21.71C10,21.9 9.75,22 9.5,22V22H9M10,16V19.08L13.08,16H20V4H4V16H10Z"/>
              </svg>
            </div>
            <h3>AI-Powered Content</h3>
            <p>Smart suggestions and industry-specific content that helps you stand out from the competition.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24">
                <path d="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z"/>
              </svg>
            </div>
            <h3>ATS Optimization</h3>
            <p>Beat applicant tracking systems with our ATS-friendly templates and keyword optimization.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24">
                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
              </svg>
            </div>
            <h3>Professional Templates</h3>
            <p>Choose from 20+ professionally designed templates crafted by HR experts and designers.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24">
                <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z"/>
              </svg>
            </div>
            <h3>Real-time Preview</h3>
            <p>See your resume come to life as you type with our instant preview and live editing features.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24">
                <path d="M17,9H7V7H17M17,13H7V11H17M14,17H7V15H14M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z"/>
              </svg>
            </div>
            <h3>Multiple Formats</h3>
            <p>Export your resume in PDF, Word, or plain text format. Perfect for any application process.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24">
                <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V11.5C14.8,12.6 13.9,13.5 12.8,13.5H11.2C10.1,13.5 9.2,12.6 9.2,11.5V10C9.2,8.6 10.6,7 12,7M12,8.2C11.2,8.2 10.5,8.7 10.5,9.5V10.5C10.5,11.3 11.2,11.8 12,11.8C12.8,11.8 13.5,11.3 13.5,10.5V9.5C13.5,8.7 12.8,8.2 12,8.2Z"/>
              </svg>
            </div>
            <h3>Privacy Protected</h3>
            <p>Your data is encrypted and secure. We never share your information with third parties.</p>
          </div>
        </div>
      </section>
      
      <section className="testimonials">
        <div className="section-header">
          <h2>Success Stories</h2>
          <p>See how ResumeForge helped professionals land their dream jobs</p>
        </div>
        
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p>"ResumeForge helped me land my dream job at Google! The ATS optimization feature was a game-changer."</p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar">SC</div>
              <div className="author-info">
                <div className="author-name">Sarah Chen</div>
                <div className="author-title">Software Engineer at Google</div>
              </div>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p>"The templates are incredibly professional. I got 3x more interview calls after using ResumeForge."</p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar">MJ</div>
              <div className="author-info">
                <div className="author-name">Michael Johnson</div>
                <div className="author-title">Product Manager at Microsoft</div>
              </div>
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-content">
              <p>"Easy to use and the results speak for themselves. Highly recommend to anyone job hunting!"</p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar">EP</div>
              <div className="author-info">
                <div className="author-name">Emily Parker</div>
                <div className="author-title">UX Designer at Amazon</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Build Your Winning Resume?</h2>
          <p>Join thousands of professionals who've transformed their careers with ResumeForge</p>
          <Link to="/signup" className="btn-primary large">
            <span>Get Started Free</span>
            <svg className="btn-icon" viewBox="0 0 24 24">
              <path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"/>
            </svg>
          </Link>
          <p className="cta-note">No credit card required • Free forever plan available</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
