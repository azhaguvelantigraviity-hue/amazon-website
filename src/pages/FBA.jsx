import React from 'react';
import './FBA.css';
import fbaHero from '../assets/make-money/fba_hero.png';

const FBA = () => {
    return (
        <div className="fba">
            <div className="fba__hero">
                <img src={fbaHero} alt="Fulfilment by Amazon" className="fba__hero-image" />
                <div className="fba__hero-content">
                    <h1>Let Amazon pick, pack, and ship your orders</h1>
                    <p>With Fulfilment by Amazon (FBA), you store your products in Amazon's fulfilment centres, and we pick, pack, ship, and provide customer service for these products.</p>
                    <button className="amazon-button">Get started with FBA</button>
                </div>
            </div>

            <div className="container fba__info">
                <section className="fba__section">
                    <h2>How FBA works</h2>
                    <div className="fba__steps">
                        <div className="fba__step">
                            <div className="fba__step-icon">📦</div>
                            <h3>1. Send your products to Amazon</h3>
                            <p>You send your new or used products to Amazon's fulfilment centres.</p>
                        </div>
                        <div className="fba__step">
                            <div className="fba__step-icon">🚚</div>
                            <h3>2. Amazon stores your products</h3>
                            <p>Amazon catalogues and stores your products in a ready-to-ship inventory.</p>
                        </div>
                        <div className="fba__step">
                            <div className="fba__step-icon">🛒</div>
                            <h3>3. Customers order your products</h3>
                            <p>When customers order your products on Amazon or other channels, we handle the transaction.</p>
                        </div>
                        <div className="fba__step">
                            <div className="fba__step-icon">✨</div>
                            <h3>4. Amazon picks and packs</h3>
                            <p>Amazon picks your products from inventory and packs them for shipping.</p>
                        </div>
                        <div className="fba__step">
                            <div className="fba__step-icon">🚛</div>
                            <h3>5. Amazon ships and provides service</h3>
                            <p>Amazon ships the products to customers and provides customer service and returns handling.</p>
                        </div>
                    </div>
                </section>

                <section className="fba__benefits">
                    <h2>Benefits of FBA</h2>
                    <div className="fba__grid">
                        <div className="fba__card">
                            <h3>Prime eligibility</h3>
                            <p>Your products are eligible for Amazon Prime, which includes fast, free delivery and other benefits for Prime members.</p>
                        </div>
                        <div className="fba__card">
                            <h3>Customer service & returns</h3>
                            <p>We handle customer service and returns for your FBA orders, saving you time and effort.</p>
                        </div>
                        <div className="fba__card">
                            <h3>Scalability</h3>
                            <p>Easily scale your business during peak seasons without having to invest in your own warehouse space or staff.</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default FBA;
