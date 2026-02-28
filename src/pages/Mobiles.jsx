import { Smartphone, Zap, Camera, Shield, Cpu, Info } from 'lucide-react';
import SignInRecommendation from '../components/SignInRecommendation';
import './Mobiles.css';

const Mobiles = () => {
    const mobileCategories = [
        { name: "Top Brands", image: "https://images.unsplash.com/photo-1592890288564-76628a30a657?w=400" },
        { name: "Bestsellers", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400" },
        { name: "New Launches", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400" },
        { name: "Budget Phones", image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=400" }
    ];

    const mobileFeatures = [
        { icon: <Cpu size={40} />, title: "Latest Processors", description: "Experience high-speed performance with the newest chipsets." },
        { icon: <Camera size={40} />, title: "Pro Photography", description: "Capture stunning moments with high-resolution lens systems." },
        { icon: <Zap size={40} />, title: "Fast Charging", description: "Get powered up in minutes with ultra-fast charging tech." },
        { icon: <Shield size={40} />, title: "Reliability", description: "Durable designs with extended software support." }
    ];

    return (
        <div className="mobiles-page">
            <section className="mobiles-hero">
                <div className="container mobiles-hero__container">
                    <div className="mobiles-hero__content">
                        <h1>Smartphones & Accessories</h1>
                        <h2>Everything you need for your digital life</h2>
                        <p>Discover the latest from top brands like Apple, Samsung, OnePlus, and more.</p>
                        <button className="mobiles-hero__btn">Explore All Mobiles</button>
                    </div>
                </div>
            </section>

            <section className="mobiles-features container">
                <div className="mobiles-features__grid">
                    {mobileFeatures.map((feature, index) => (
                        <div key={index} className="mobile-feature">
                            <div className="mobile-feature__icon">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mobiles-categories container">
                <h3>Shop by Category</h3>
                <div className="mobiles-categories__grid">
                    {mobileCategories.map((cat, index) => (
                        <div key={index} className="mobile-category-card">
                            <div className="mobile-category-card__img">
                                <img src={cat.image} alt={cat.name} />
                            </div>
                            <p>{cat.name}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mobiles-info container">
                <div className="mobiles-info__card">
                    <Info size={40} className="mobiles-info__icon" />
                    <div>
                        <h3>Why shop Mobiles on Amazon?</h3>
                        <p>Enjoy No Cost EMI, Exchange Offers, and Scheduled Delivery on top smartphones. Plus, get 24-hour setup assistance.</p>
                    </div>
                    <button className="mobiles-info__btn">Learn More</button>
                </div>
            </section>

            <SignInRecommendation />
        </div>
    );
};

export default Mobiles;
