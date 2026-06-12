import React from 'react';
import { Award, Compass, Eye, ShieldCheck, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="container section-padding" style={{ minHeight: '80vh' }}>
      {/* Hero Banner */}
      <div className="about-hero">
        <span style={{ textTransform: 'uppercase', color: 'var(--primary)', fontWeight: 700, letterSpacing: '0.15em', fontSize: '0.9rem' }}>
          Our Story
        </span>
        <h1 className="heading-serif" style={{ fontSize: '3rem', marginTop: '12px', marginBottom: '20px' }}>
          Crafting Aura Since 2022
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', maxWidth: '650px', margin: '0 auto', lineHeight: '1.6' }}>
          We believe in items that last. Aura was founded on the core principle of merging high-fidelity ergonomics with minimalist aesthetic values.
        </p>
      </div>

      {/* Narrative Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'center', marginTop: '60px' }}>
        <div>
          <img
            src="https://images.unsplash.com/photo-1581781894098-4c8d50b44589?w=600&auto=format&fit=crop&q=80"
            alt="Craftsman Worktable"
            style={{ borderRadius: '20px', width: '100%', height: '380px', objectFit: 'cover', boxShadow: 'var(--shadow-md)' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 className="heading-serif" style={{ fontSize: '2rem' }}>A Manifesto of Pure Intention</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            In a world flooded with disposable items, Aura chooses another direction. We curate daily essentials—from active noise-cancelling headphones to organic knitted wear—that do not just serve a function, but add architectural beauty and focus to your daily environment.
          </p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
            Every product in our catalog goes through hundreds of hours of design reviews, material stress testing, and ethical factory vetting. We care about the stitch counts, the tactile click of buttons, and the environmental footprint of our packaging material.
          </p>
        </div>
      </div>

      {/* Brand Values pillars */}
      <div style={{ marginTop: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 className="section-title heading-serif">Core Pillars of Aura</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Our philosophy, rooted in conscious creation.</p>
        </div>

        <div className="about-features">
          <div className="about-feature-card">
            <div className="about-feature-icon" style={{ display: 'inline-flex', justifyContent: 'center' }}>
              <Compass size={32} />
            </div>
            <h3 style={{ fontWeight: 700, fontSize: '1.1rem', margin: '14px 0 10px' }}>Ethical Sourcing</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              We partner exclusively with workshops that pay living wages and adhere to strict safety codes.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon" style={{ display: 'inline-flex', justifyContent: 'center' }}>
              <Award size={32} />
            </div>
            <h3 style={{ fontWeight: 700, fontSize: '1.1rem', margin: '14px 0 10px' }}>Timeless Aesthetics</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              Our design team avoids passing trends, crafting shapes and palettes that look beautiful in any decade.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon" style={{ display: 'inline-flex', justifyContent: 'center' }}>
              <ShieldCheck size={32} />
            </div>
            <h3 style={{ fontWeight: 700, fontSize: '1.1rem', margin: '14px 0 10px' }}>Uncompromising Quality</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              We offer extended warranties on our tech gadgets because we know they are engineered to last.
            </p>
          </div>
        </div>
      </div>

      {/* Customer Trust Quote */}
      <div className="newsletter-section" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', marginTop: '80px', padding: '50px 30px' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <Heart size={32} style={{ color: 'var(--primary)', marginBottom: '20px' }} />
          <p className="heading-serif" style={{ fontSize: '1.35rem', fontStyle: 'italic', lineHeight: '1.6', marginBottom: '20px' }}>
            "Good design is not just what it looks like and feels like. Good design is how it works and how it integrates into the user's life without creating clutter."
          </p>
          <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, color: 'var(--text-secondary)' }}>
            Aura Creative Studio
          </span>
        </div>
      </div>
    </div>
  );
};

export default About;
