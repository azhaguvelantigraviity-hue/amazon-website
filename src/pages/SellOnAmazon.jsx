import { ChevronRight, Play } from 'lucide-react';
import './SellOnAmazon.css';

const SellOnAmazon = () => {
    return (
        <div className="sell-on-amazon">
            {/* Top Banner section */}
            <section className="sell-hero">
                <div className="sell-hero-container">
                    <div className="sell-hero-content">
                        <h1>Launch your<br />business & get<br />benefits up to<br />₹41,000*</h1>
                        <p>Register with a valid GSTIN and an active bank account to<br />become an Amazon.in seller.</p>
                        <button className="btn-primary">Start Selling</button>
                    </div>
                    <div className="sell-hero-image">
                        <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop" alt="Seller with packages" />
                        <div className="tooltip tooltip-top">
                            <span className="check-icon">✓</span> Free doorstep Pickup
                        </div>
                        <div className="tooltip tooltip-middle">
                            <span className="check-icon">✓</span> Payments to bank account directly
                        </div>
                        <div className="tooltip tooltip-bottom">
                            <span className="check-icon">✓</span> Sell effortlessly with FBA
                        </div>
                    </div>
                </div>
            </section>

            {/* Incentives Section */}
            <section className="sell-incentives">
                <div className="incentive-badge">NEW</div>
                <h2>New Seller Incentive</h2>

                <div className="incentives-grid">
                    <div className="incentive-card">
                        <h3>₹26,000</h3>
                        <p>Ads services & rewards<br />from Accelerator Program</p>
                    </div>
                    <div className="incentive-card highlight-border">
                        <h3>₹10,000</h3>
                        <p>Free Account Management<br />services & FBA fee<br />waivers**</p>
                    </div>
                    <div className="incentive-card">
                        <h3>₹5,000</h3>
                        <p>Rewards as you scale by leveraging<br />our tools</p>
                    </div>
                </div>

                <a href="#" className="know-more-link">Know more <ChevronRight size={14} /></a>
            </section>

            {/* Referral Fee Section */}
            <section className="sell-referral">
                <div className="referral-content">
                    <p className="referral-text">
                        Sellers can now get further benefits on multi-unit purchases,
                        enjoying up to 20% + pay less in fee per additional unit sold. By
                        creating promotions like "Buy 2, Get 10% Off", sellers can
                        maximize their savings under the new fee structure.
                    </p>
                    <a href="#" className="referral-link">Create promotions now <ChevronRight size={12} /></a>

                    <div className="bazaar-tag">0% REFERRAL FEE on BAZAAR</div>
                    <p className="referral-text">
                        Sellers on Amazon Bazaar will continue to enjoy zero referral fees
                        on numerous products across a wide spectrum of categories, and
                        0% return fee till free evaluation of up to ₹1k in weight handling
                        level.
                    </p>
                    <a href="#" className="referral-link">Know more (T&C) <ChevronRight size={12} /></a>
                </div>

                <div className="referral-image">
                    <img src="https://images.unsplash.com/photo-1596495577886-d920f1fb7238?w=400&auto=format&fit=crop" alt="0% Referral Fee" />
                    <div className="zero-percent-badge">
                        <div className="zero-text">0<span className="percent">%</span></div>
                        <div className="referral-banner-text">REFERRAL<br />FEE</div>
                    </div>
                </div>
            </section>

            {/* How to Sell Section */}
            <section className="how-to-sell">
                <h2>How to sell on Amazon.in?</h2>
                <div className="steps-container">
                    <div className="step-card">
                        <div className="step-icon">
                            <img src="https://images.unsplash.com/photo-1611162616305-c1fc34e4f208?w=200&auto=format&fit=crop" alt="Register" />
                        </div>
                        <div className="step-content">
                            <h3>STEP 1: Register your account</h3>
                            <p>Register on Amazon.in with GST/PAN details and an active bank account</p>
                        </div>
                    </div>

                    <div className="step-card">
                        <div className="step-icon">
                            <img src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=200&auto=format&fit=crop" alt="Choose storage" />
                        </div>
                        <div className="step-content">
                            <h3>STEP 2: Choose storage & shipping</h3>
                            <p>Choose storage, packaging, and delivery options</p>
                        </div>
                    </div>

                    <div className="step-card">
                        <div className="step-icon">
                            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&auto=format&fit=crop" alt="List products" />
                        </div>
                        <div className="step-content">
                            <h3>STEP 3: List your products</h3>
                            <p>List your products by providing product and brand details</p>
                        </div>
                    </div>

                    <div className="step-card">
                        <div className="step-icon">
                            <img src="https://images.unsplash.com/photo-1556740714-a8395b3bf30f?w=200&auto=format&fit=crop" alt="Complete orders" />
                        </div>
                        <div className="step-content">
                            <h3>STEP 4: Complete orders & get paid</h3>
                            <p>Deliver orders to customers on time and get paid within 7 days of delivery</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Become a Seller Section */}
            <section className="why-sell">
                <h2>Why become a seller on Amazon.in?</h2>
                <div className="benefits-container">
                    <div className="benefit-card">
                        <h3>Crores of customers</h3>
                        <p>Reach a huge set of customers on Amazon.in across India and across the globe instantly.</p>
                    </div>
                    <div className="benefit-card">
                        <h3>28,000 crorepati sellers</h3>
                        <p>28,000+ Indian sellers in 2021 alone made sales upwards.</p>
                    </div>
                    <div className="benefit-card">
                        <h3>Unbeatable Reach</h3>
                        <p>Deliver to 100% of India's serviceable pincodes, through Easy Ship & Fulfillment by Amazon.</p>
                    </div>
                </div>
                <button className="btn-primary mt-30">Start Selling</button>
            </section>

            {/* Testimonials Section */}
            <section className="testimonials">
                <div className="testimonials-header">
                    <h2>Here's what Amazon.in sellers are saying:</h2>
                </div>

                <div className="testimonial-row">
                    <div className="testimonial-video-container">
                        <div className="video-thumb">
                            <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&auto=format&fit=crop" alt="Sumaira Koshi" />
                            <div className="play-btn">
                                <Play size={24} fill="white" />
                            </div>
                        </div>
                    </div>
                    <div className="testimonial-content">
                        <div className="quote-brand">CRAZE OF SARA'S CRAFTS</div>
                        <div className="quote-mark">“</div>
                        <p className="quote-text">From five members to fifteen, a little trust can go a long way.</p>
                        <div className="quote-author">
                            <strong>Sumaira Koshi</strong><br />
                            Founder, Craze of Sara's Crafts
                        </div>
                    </div>
                </div>

                <div className="testimonial-row reverse">
                    <div className="testimonial-content">
                        <div className="quote-brand">GOODNESS PET FOOD</div>
                        <div className="quote-mark">“</div>
                        <p className="quote-text">We went from sales of 10,000 rupees to 5 lakh in just two and a half years.</p>
                        <div className="quote-author">
                            <strong>Dheepesh Rajaram</strong><br />
                            Founder, Goodness Pet Food
                        </div>
                    </div>
                    <div className="testimonial-video-container">
                        <div className="video-thumb">
                            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop" alt="Dheepesh Rajaram" />
                            <div className="play-btn">
                                <Play size={24} fill="white" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA Section */}
            <section className="bottom-cta">
                <div className="bottom-cta-container">
                    <div className="cta-content">
                        <h2>Start selling today</h2>
                        <p>Put your products in front of crores of customers</p>
                        <button className="btn-primary">Start Selling</button>
                    </div>
                    <div className="cta-image">
                        <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop" alt="Airplane delivering packages" />
                        <div className="plane-graphic"></div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SellOnAmazon;
