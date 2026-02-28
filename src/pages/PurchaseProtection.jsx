import React from 'react';
import './PurchaseProtection.css';

const PurchaseProtection = () => {
    return (
        <div className="purchase-protection">
            <div className="container">
                <h1 className="purchase-protection__title">Help and Customer Service</h1>

                <div className="purchase-protection__content">
                    <aside className="purchase-protection__sidebar">
                        <h3>Site Features</h3>
                        <ul>
                            <li className="active">100% Purchase Protection</li>
                            <li>Tell us about a lower price</li>
                            <li>About Pallet Homes</li>
                            <li>About Public Information</li>
                            <li>About Public Activity</li>
                            <li>What is the Daily To-Hover Program?</li>
                            <li>Amazon Community</li>
                        </ul>
                    </aside>

                    <main className="purchase-protection__main">
                        <section className="purchase-protection__section">
                            <h1>100% Purchase Protection</h1>
                            <p className="purchase-protection__disclaimer">Disclaimer: In the event of any discrepancy or conflict, the English version will prevail over the translation.</p>
                            <p>We are committed to ensure 100% Purchase Protection for customers by offering genuine products, secure payments and easy returns for items shopped on Amazon.in.</p>

                            <ul className="purchase-protection__links">
                                <li><a href="#genuine">Genuine Products</a></li>
                                <li><a href="#secure">Secure Payments and Safe Ordering</a></li>
                                <li><a href="#returns">Easy Returns</a></li>
                            </ul>
                        </section>

                        <section id="genuine" className="purchase-protection__section">
                            <h2>Genuine Products 🛡️</h2>
                            <p>Sellers are committed to sell only genuine products to customers on Amazon.in. All sellers listing their products on Amazon.in are required to enter an agreement to list and sell only genuine products.</p>
                        </section>

                        <section id="secure" className="purchase-protection__section">
                            <h2>Secure Payments and Safe Ordering</h2>
                            <p>Amazon understands that you care about how information about you is used and shared. We appreciate your trust in us to do that carefully and sensibly. Your privacy is important to us and we work to keep your information secure.</p>
                            <h3>How Secure is Information I share with Amazon.in?</h3>
                            <p>Our secure-server software encrypts all your personal information including credit or debit card number, name and address. The encryption process takes the characters you enter and converts them into bits of code that are then securely transmitted over the Internet.</p>
                        </section>

                        <section id="returns" className="purchase-protection__section">
                            <h2>Easy Returns 🔄</h2>
                            <p>Returns are easy with our online returns centre. While most items can be returned for a refund or replacement within a 10-day return window, return policies may be different across product categories.</p>
                        </section>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default PurchaseProtection;
