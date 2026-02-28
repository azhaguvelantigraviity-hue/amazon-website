import React from 'react';
import './Help.css';

const Help = () => {
    const helpCards = [
        { title: 'Your Orders', desc: 'Track packages\nEdit or cancel orders', icon: '📦' },
        { title: 'Returns and Refunds', desc: 'Return or exchange items\nPrint return mailing labels', icon: '🔄' },
        { title: 'Manage Addresses', desc: 'Update your addresses\nAdd address, landmark details', icon: '🏠' },
        { title: 'Manage Prime', desc: 'View your benefits\nMembership details', icon: '✨' },
        { title: 'Payment Settings', desc: 'Add or edit payment methods\nChange expired debit or credit card', icon: '💳' },
        { title: 'Account Settings', desc: 'Change your email or password\nUpdate login information', icon: '👤' },
        { title: 'Digital Services and Device Support', desc: 'Find device help and support\nTroubleshoot device issues', icon: '📱' },
    ];

    return (
        <div className="help-page">
            <div className="container">
                <h1 className="help-page__title">Hello. What can we help you with?</h1>

                <div className="help-page__section">
                    <h2>Some things you can do here</h2>
                    <div className="help-page__grid">
                        {helpCards.map((card, index) => (
                            <div key={index} className="help-page__card">
                                <div className="help-page__card-icon">{card.icon}</div>
                                <div className="help-page__card-content">
                                    <h3>{card.title}</h3>
                                    <p>{card.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="help-page__search-section">
                    <h2>Find more solutions <span className="help-page__search-hint">Type something like, "question about a charge"</span></h2>
                    <div className="help-page__search-bar">
                        <span className="help-page__search-icon">🔍</span>
                        <input type="text" placeholder="" />
                    </div>
                </div>

                <div className="help-page__footer-links">
                    <div className="help-page__footer-column">
                        <h3>More Support Options</h3>
                        <ul>
                            <li>Product Troubleshooting</li>
                            <li>Amazon Bazaar</li>
                            <li>Devices & Digital Services (D2S)</li>
                            <li>More Help (D2S)</li>
                            <li>Amazon Business</li>
                            <li>Other Topics & More Help</li>
                            <li>Self Service</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Help;
