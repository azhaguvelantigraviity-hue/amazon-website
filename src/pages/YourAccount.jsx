import React from 'react';
import './YourAccount.css';

const YourAccount = () => {
    const accountCards = [
        { title: 'Your Orders', desc: 'Track, return, or buy things again', icon: '📦' },
        { title: 'Login & security', desc: 'Edit login, name, and mobile number', icon: '🔐' },
        { title: 'Prime', desc: 'View benefits and payment settings', icon: '✨' },
        { title: 'Your Addresses', desc: 'Edit addresses for orders and gifts', icon: '📍' },
        { title: 'Your business account', desc: 'Sign up for free to save up to 28% with GST invoice', icon: '💼' },
        { title: 'Payment options', desc: 'Edit or add payment methods', icon: '💳' },
        { title: 'Amazon Pay balance', desc: 'Add money to your balance', icon: '💰' },
    ];

    const linksSections = [
        {
            title: 'Digital content and devices',
            links: ['Apps and more', 'Content and devices', 'Digital gifts you\'ve received', 'Digital and device forum']
        },
        {
            title: 'Email alerts, messages, and ads',
            links: ['Advertising preferences', 'Communication preferences', 'SMS alert preferences', 'Message Centre', 'Alexa shopping notifications']
        },
        {
            title: 'More ways to pay',
            links: ['Default Purchase Settings', 'Amazon Pay', 'Coupons']
        },
        {
            title: 'Ordering and shopping preferences',
            links: ['Leave packaging feedback', 'Lists', 'Manage saved IDs', 'Your Shopping preferences', 'Your Content', 'Language settings']
        },
        {
            title: 'Other accounts',
            links: ['Account Linking', 'Seller account', 'Amazon Web Services']
        },
        {
            title: 'Shopping programs and rentals',
            links: ['Manage Your Amazon Family', 'Subscribe & Save', 'Shop the Kids\' Store by age']
        },
        {
            title: 'Subscriptions',
            links: ['Email', 'Memberships & Subscriptions']
        },
        {
            title: 'Manage your data',
            links: ['Request your data', 'Manage apps and services with data access', 'Close Your Amazon Account', 'Privacy Notice']
        }
    ];

    return (
        <div className="your-account">
            <div className="container">
                <h1 className="your-account__title">Your Account</h1>

                <div className="your-account__grid">
                    {accountCards.map((card, index) => (
                        <div key={index} className="your-account__card">
                            <div className="your-account__card-icon">{card.icon}</div>
                            <div className="your-account__card-content">
                                <h3>{card.title}</h3>
                                <p>{card.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <hr className="your-account__divider" />

                <div className="your-account__links-container">
                    {linksSections.map((section, index) => (
                        <div key={index} className="your-account__links-section">
                            <h3>{section.title}</h3>
                            <ul>
                                {section.links.map((link, lIndex) => (
                                    <li key={lIndex}><a href="#">{link}</a></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default YourAccount;
