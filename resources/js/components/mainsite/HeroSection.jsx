import React from 'react';

export default function HeroSection() {
    return (
        <div className="hero-section">
            <div className="hero-content">
                <h1>Welcome to Our Store</h1>
                <p>Discover amazing products at unbeatable prices</p>
                <button className="cta-button">Shop Now</button>
            </div>
            <div className="hero-image">
                <img src="/images/hero-banner.jpg" alt="Hero Banner" />
            </div>
            <div className="promo-banner">
                <span>🎉 Summer Sale: Get 30% Off on All Items!</span>
            </div>
        </div>
    );
}