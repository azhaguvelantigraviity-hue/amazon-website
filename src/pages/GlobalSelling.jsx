import React from 'react';
import './GlobalSelling.css';
import globalHero from '../assets/make-money/global_selling_hero.png';

const GlobalSelling = () => {
    return (
        <div className="global-selling">
            <div className="global-selling__hero">
                <img src={globalHero} alt="Global Selling" className="global-selling__hero-image" />
                <div className="global-selling__hero-content">
                    <h1>Sell globally with Amazon</h1>
                    <p>Reach hundreds of millions of customers around the world. Expand your business across 200+ countries.</p>
                    <button className="amazon-button">Start Selling Globally</button>
                </div>
            </div>

            <div className="container global-selling__info">
                <section className="global-selling__section">
                    <h2>Why sell globally?</h2>
                    <div className="global-selling__grid">
                        <div className="global-selling__card">
                            <h3>Reach a global audience</h3>
                            <p>Amazon has stores in 20 countries. One account gives you access to customers worldwide.</p>
                        </div>
                        <div className="global-selling__card">
                            <h3>Simplify logistics</h3>
                            <p>Use Fulfilled by Amazon (FBA) to ship your products globally with ease. We handle the heavy lifting.</p>
                        </div>
                        <div className="global-selling__card">
                            <h3>Local expertise</h3>
                            <p>Benefit from Amazon's local currency payments, customer support, and regulatory compliance expertise.</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default GlobalSelling;
