import React from 'react';
import './Sell.css';

const Sell = () => {
    return (
        <div className="sell-page">
            <section className="sell-hero">
                <div className="container sell-hero__container">
                    <div className="sell-hero__content">
                        <h1>Launch your business & get benefits up to ₹41,000*</h1>
                        <p>Register with a valid GSTIN and an active bank account to become an Amazon.in seller.</p>
                        <button className="sell-hero__btn">Start Selling</button>
                    </div>
                    <div className="sell-hero__image">
                        <img src="https://images.pexels.com/photos/4482900/pexels-photo-4482900.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Successful Seller" />
                    </div>
                </div>
            </section>

            <section className="sell-incentives container">
                <div className="incentive-header">
                    <span className="incentive-badge">NEW</span>
                    <h2>New Seller Incentive</h2>
                </div>
                <div className="incentive-grid">
                    <div className="incentive-card">
                        <h3>₹26,000</h3>
                        <p>Ad credits in 2 months from Go-To-Market Program</p>
                    </div>
                    <div className="incentive-card">
                        <h3>₹10,000</h3>
                        <p>Fee waiver for processing orders via FBA for the first time</p>
                    </div>
                    <div className="incentive-card">
                        <h3>₹5,000</h3>
                        <p>Incentives rewards by joining more Selection</p>
                    </div>
                </div>
                <div className="learn-more-wrapper">
                    <button className="learn-more-link">Learn More ➔</button>
                </div>
            </section>

            <section className="sell-referral container">
                <div className="referral-box">
                    <div className="referral-text">
                        <p>Sellers can now get their first 50 referral fee waivers, enjoy up to ₹25+ savings in fees on a set of monthly selling promotions.</p>
                        <p className="referral-small">Starting 1st Apr, sellers can maximize their savings on of the new fee structure.</p>
                    </div>
                    <div className="referral-percentage">
                        <div className="percentage-circle">
                            <span className="big-percent">0%</span>
                            <span className="percent-label">REFERRAL FEE</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="sell-steps container">
                <h2 className="section-title">How to sell on Amazon.in?</h2>
                <div className="steps-grid">
                    <div className="step-card">
                        <div className="step-icon">
                            <img src="https://images.pexels.com/photos/5076531/pexels-photo-5076531.jpeg?auto=compress&cs=tinysrgb&w=200" alt="Register" />
                        </div>
                        <div className="step-text">
                            <h3>STEP 1: Register your account</h3>
                            <p>Register as a seller with GSTIN and an active bank account.</p>
                        </div>
                    </div>
                    <div className="step-card">
                        <div className="step-icon">
                            <img src="https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=200" alt="Shipping" />
                        </div>
                        <div className="step-text">
                            <h3>STEP 2: Choose storage & shipping</h3>
                            <p>Choose storage, packaging and delivery options.</p>
                        </div>
                    </div>
                    <div className="step-card">
                        <div className="step-icon">
                            <img src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=200" alt="List" />
                        </div>
                        <div className="step-text">
                            <h3>STEP 3: List your products</h3>
                            <p>Add your products to the Amazon.in marketplace.</p>
                        </div>
                    </div>
                    <div className="step-card">
                        <div className="step-icon">
                            <img src="https://images.pexels.com/photos/5697253/pexels-photo-5697253.jpeg?auto=compress&cs=tinysrgb&w=200" alt="Paid" />
                        </div>
                        <div className="step-text">
                            <h3>STEP 4: Complete orders & get paid</h3>
                            <p>Deliver orders accurately and get paid in your bank account.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="sell-why container">
                <h2 className="section-title">Why become a seller on Amazon.in?</h2>
                <div className="why-grid">
                    <div className="why-card">
                        <h3>Crores of customers</h3>
                        <p>Reach millions of customers across India's most trusted shopping destination.</p>
                    </div>
                    <div className="why-card">
                        <h3>28,000+ pincode deliver</h3>
                        <p>19,000+ cities & villages are delivered by Amazon Easyship.</p>
                    </div>
                    <div className="why-card">
                        <h3>Unbeatable Reach</h3>
                        <p>Deliver to 100% of India's serviceable pincodes through local and global network.</p>
                    </div>
                </div>
                <div className="why-btn-wrapper">
                    <button className="sell-hero__btn">Start Selling</button>
                </div>
            </section>

            <section className="sell-testimonials container">
                <h2 className="section-title">Here's what Amazon.in sellers are saying:</h2>
                <div className="testimonial-row">
                    <div className="testimonial-item">
                        <div className="testimonial-video">
                            <img src="https://images.pexels.com/photos/7172825/pexels-photo-7172825.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Vandana" />
                            <div className="play-button">▶</div>
                        </div>
                        <div className="testimonial-quote">
                            <span className="quote-icon">“</span>
                            <p>From five members to fifteen, a little trust can go a long way.</p>
                            <p className="seller-meta"><strong>Vandana Kathi</strong><br />Founder, Cloth Shop, Delhi</p>
                        </div>
                    </div>
                    <div className="testimonial-item reverse">
                        <div className="testimonial-quote">
                            <span className="quote-icon">“</span>
                            <p>We went from sales of 10,000 rupees to 5 lakh in just two and a half years.</p>
                            <p className="seller-meta"><strong>Dheepak Rajaram</strong><br />Founder, Handmade Store</p>
                        </div>
                        <div className="testimonial-video">
                            <img src="https://images.pexels.com/photos/7750106/pexels-photo-7750106.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Dheepak" />
                            <div className="play-button">▶</div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="sell-bottom">
                <div className="container sell-bottom-flex">
                    <div className="sell-bottom-text">
                        <h2>Start selling today</h2>
                        <p>Put your products in front of crores of customers across India.</p>
                        <button className="sell-hero__btn">Start Selling</button>
                    </div>
                    <div className="sell-bottom-image">
                        <img src="https://images.pexels.com/photos/936048/pexels-photo-936048.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Aeroplane Delivery" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Sell;
