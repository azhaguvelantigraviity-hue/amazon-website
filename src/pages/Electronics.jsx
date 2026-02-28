import { Laptop, Headphones, Camera, Watch, ShieldCheck, RefreshCw, CreditCard, ChevronRight } from 'lucide-react';
import './Electronics.css';

const Electronics = () => {
    const categories = [
        {
            name: "Laptops & Tablets",
            image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=600",
            deals: "Up to 40% off"
        },
        {
            name: "Audio & Headphones",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600",
            deals: "Starting ₹899"
        },
        {
            name: "Cameras & Accessories",
            image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600",
            deals: "No Cost EMI"
        },
        {
            name: "Smart Watches",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600",
            deals: "New Launches"
        }
    ];

    const features = [
        { icon: <CreditCard size={32} />, title: "No Cost EMI", desc: "Pay in easy monthly installments at no extra cost." },
        { icon: <RefreshCw size={32} />, title: "Product Exchange", desc: "Get high value for your old devices instantly." },
        { icon: <ShieldCheck size={32} />, title: "Extended Warranty", desc: "Protect your gadgets beyond the manufacturer warranty." }
    ];

    return (
        <div className="electronics-page">
            <section className="electronics-hero">
                <div className="container electronics-hero__container">
                    <div className="electronics-hero__content">
                        <span className="badge">Featured Deals</span>
                        <h1>Upgrade Your Tech</h1>
                        <p>Explore the latest in electronics with cutting-edge features and unbeatable offers.</p>
                        <div className="electronics-hero__actions">
                            <button className="btn-primary">Shop Now</button>
                            <button className="btn-secondary">View Deals</button>
                        </div>
                    </div>
                    <div className="electronics-hero__image">
                        <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=800" alt="Latest Devices" />
                    </div>
                </div>
            </section>

            <section className="electronics-features container">
                <div className="features-grid">
                    {features.map((f, i) => (
                        <div key={i} className="feature-card">
                            <div className="feature-card__icon">{f.icon}</div>
                            <div className="feature-card__text">
                                <h3>{f.title}</h3>
                                <p>{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="electronics-categories container">
                <div className="section-header">
                    <h2>Shop by Category</h2>
                    <a href="#" className="view-link">See all <ChevronRight size={16} /></a>
                </div>
                <div className="categories-grid">
                    {categories.map((cat, i) => (
                        <div key={i} className="category-card">
                            <div className="category-card__img">
                                <img src={cat.image} alt={cat.name} />
                            </div>
                            <div className="category-card__info">
                                <h3>{cat.name}</h3>
                                <span className="category-card__deals">{cat.deals}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="electronics-promo container">
                <div className="promo-banner">
                    <div className="promo-content">
                        <h3>Exclusive Launch</h3>
                        <h2>Pro Audio Collection 2026</h2>
                        <p>Experience sound like never before with our new studio-grade headphones.</p>
                        <button className="promo-btn">Explore Collection</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Electronics;
