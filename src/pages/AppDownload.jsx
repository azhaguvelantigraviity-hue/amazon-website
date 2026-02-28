import React from 'react';
import './AppDownload.css';
import appHero from '../assets/make-money/app_download_hero.png';

const AppDownload = () => {
    const features = [
        {
            title: 'Track your orders in real time',
            desc: 'Set up to get notification so you know exactly when your delivery will arrive.',
            icon: '📍'
        },
        {
            title: 'Chat with customer service',
            desc: 'Use the app\'s chat feature to easily connect with customer service.',
            icon: '💬'
        },
        {
            title: 'Shop & pay with Amazon Pay',
            desc: 'Pay bills, pay at stores, transfer money & more on the app using Amazon pay',
            icon: '💳'
        },
        {
            title: 'Shopping made easy with Alexa',
            desc: 'Making your shopping experience more interactive with the Alexa feature on the app',
            icon: '🎙️'
        },
        {
            title: 'Safe and secure payment',
            desc: 'Shop with peace of mind knowing that your personal payments are securely protected.',
            icon: '🔒'
        },
        {
            title: 'App only offers',
            desc: 'Get exclusive access to exciting offers and events only on the Amazon App',
            icon: '🏷️'
        }
    ];

    return (
        <div className="app-download">
            <div className="app-download__hero">
                <div className="container app-download__hero-container">
                    <div className="app-download__hero-text">
                        <h1>Download the Amazon App</h1>
                        <p>Shopping on the go</p>
                        <div className="app-download__badges">
                            <div className="app-download__badge">App Store</div>
                            <div className="app-download__badge">Google Play</div>
                        </div>
                    </div>
                    <div className="app-download__hero-image">
                        <img src={appHero} alt="Amazon App" />
                    </div>
                </div>
            </div>

            <div className="container app-download__features">
                <h2 className="app-download__features-title">Browse, search and shop millions of items from your fingertip</h2>
                <div className="app-download__features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="app-download__feature">
                            <div className="app-download__feature-icon">{feature.icon}</div>
                            <div className="app-download__feature-content">
                                <h3>{feature.title}</h3>
                                <p>{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AppDownload;
