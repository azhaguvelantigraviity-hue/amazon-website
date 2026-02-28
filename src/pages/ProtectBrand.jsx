import React from 'react';
import './ProtectBrand.css';
import protectHero from '../assets/make-money/protect_brand_hero.png';

const ProtectBrand = () => {
    return (
        <div className="protect-brand">
            <div className="protect-brand__hero">
                <img src={protectHero} alt="Protect Your Brand" className="protect-brand__hero-image" />
                <div className="protect-brand__hero-content">
                    <h1>Protect and build your brand on Amazon</h1>
                    <p>Over 700,000 brands worldwide are growing their business on Amazon with Brand Registry.</p>
                    <button className="amazon-button">Get started</button>
                </div>
            </div>

            <div className="container protect-brand__info">
                <section className="protect-brand__section">
                    <h2>Why enroll in Brand Registry?</h2>
                    <div className="protect-brand__grid">
                        <div className="protect-brand__card">
                            <h3>Accurate brand representation</h3>
                            <p>Once you enroll, you’ll have more influence and control over your brand’s product listings on Amazon.</p>
                        </div>
                        <div className="protect-brand__card">
                            <h3>Powerful brand protection</h3>
                            <p>Our automated protections use information about your brand to proactively remove suspected infringing or inaccurate content.</p>
                        </div>
                        <div className="protect-brand__card">
                            <h3>Brand building tools</h3>
                            <p>Access tools like A+ Content, Brand Stores, Sponsored Brands, and Brand Analytics to help you grow your brand.</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ProtectBrand;
