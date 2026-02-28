import React from 'react';
import './Affiliate.css';
import affiliateHero from '../assets/make-money/affiliate_hero.png';

const Affiliate = () => {
    return (
        <div className="affiliate">
            <div className="affiliate__hero">
                <img src={affiliateHero} alt="Amazon Associates" className="affiliate__hero-image" />
                <div className="affiliate__hero-content">
                    <div className="affiliate__logo">amazon associates</div>
                    <h1>Recommend Products. Earn Advertising Fees.</h1>
                    <button className="amazon-button">Sign up</button>
                </div>
            </div>

            <div className="container affiliate__info">
                <section className="affiliate__section">
                    <h2>Amazon Associates - Amazon's affiliate marketing program</h2>
                    <p className="affiliate__intro">Welcome to one of the largest affiliate marketing programs in the world. The Amazon Associates Program helps content creators, publishers and bloggers monetize their traffic. With millions of products and programs available on Amazon, associates use easy link-building tools to direct their audience to their recommendations, and earn from qualifying purchases and programs.</p>

                    <div className="affiliate__steps">
                        <div className="affiliate__step">
                            <div className="affiliate__step-number">1</div>
                            <h3>Sign up</h3>
                            <p>Join tens of thousands of creators, publishers and bloggers who are earning with the Amazon Associates Program.</p>
                        </div>
                        <div className="affiliate__step">
                            <div className="affiliate__step-number">2</div>
                            <h3>Recommend</h3>
                            <p>Share millions of products with your audience. We have customized linking tools for large publishers, individual bloggers and social media influencers.</p>
                        </div>
                        <div className="affiliate__step">
                            <div className="affiliate__step-number">3</div>
                            <h3>Earn</h3>
                            <p>Earn up to 10% in affiliate fees from qualifying purchases and programs. Our competitive conversion rates help maximize earnings.</p>
                        </div>
                    </div>
                </section>

                <section className="affiliate__faq">
                    <h2>Frequently Asked Questions</h2>
                    <div className="affiliate__faq-grid">
                        <div className="affiliate__faq-item">
                            <h3>How does the Associates Program work?</h3>
                            <p>You can share products and available programs on Amazon with your audience through customized linking tools and earn money on qualifying purchases and customer actions like signing up for a free trial program.</p>
                        </div>
                        <div className="affiliate__faq-item">
                            <h3>How do I qualify for this program?</h3>
                            <p>Bloggers, publishers and content creators with a qualifying website or mobile app can participate in this program.</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Affiliate;
