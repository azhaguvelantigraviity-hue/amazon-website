import { Home, Coffee, Lamp, Bed, UtilityPole, ChevronRight, Star } from 'lucide-react';
import SignInRecommendation from '../components/SignInRecommendation';
import './HomeKitchen.css';

const HomeKitchen = () => {
    const categories = [
        {
            title: "Kitchen Appliances",
            image: "https://images.unsplash.com/photo-1510137600163-2729bc6959a6?w=400",
            items: ["Mixer Grinders", "Water Purifiers", "Electric Kettles", "Air Fryers"]
        },
        {
            title: "Home Decor",
            image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400",
            items: ["Wall Decor", "Clocks", "Vases", "Candles"]
        },
        {
            title: "Furniture",
            image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400",
            items: ["Sofas", "Beds", "Dining Tables", "Office Chairs"]
        },
        {
            title: "Home Improvement",
            image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400",
            items: ["Cleaning Supplies", "Tools", "Electricals", "Paint"]
        }
    ];

    const featuredProducts = [
        {
            title: "Prestige Iris Plus 750 W Mixer Grinder",
            image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400",
            rating: 4.5,
            price: "₹3,499",
            oldPrice: "₹6,295",
            discount: "44% off"
        },
        {
            title: "Lifelong LLM234 Air Fryer for Home",
            image: "https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=400",
            rating: 4.2,
            price: "₹2,699",
            oldPrice: "₹8,000",
            discount: "66% off"
        },
        {
            title: "Pigeon Amaze Plus Electric Kettle",
            image: "https://images.unsplash.com/photo-1594179047519-f347310d3322?w=400",
            rating: 4.0,
            price: "₹625",
            oldPrice: "₹1,245",
            discount: "50% off"
        },
        {
            title: "Solimo 100% Cotton 144 TC Bedsheet",
            image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400",
            rating: 4.3,
            price: "₹799",
            oldPrice: "₹1,500",
            discount: "47% off"
        }
    ];

    return (
        <div className="home-kitchen-page">
            <header className="hk-hero">
                <div className="hk-hero__overlay"></div>
                <div className="container hk-hero__content">
                    <h1>Upgrade Your Living Space</h1>
                    <p>Discover the best in Kitchen, Home Decor, and Furniture with exclusive deals.</p>
                    <button className="hk-btn-primary">Shop All Home & Kitchen</button>
                </div>
            </header>

            <section className="hk-categories container">
                <h2>Shop by Category</h2>
                <div className="hk-categories-grid">
                    {categories.map((cat, i) => (
                        <div key={i} className="hk-category-card">
                            <div className="hk-category-card__image">
                                <img src={cat.image} alt={cat.title} />
                            </div>
                            <h3>{cat.title}</h3>
                            <ul className="hk-category-list">
                                {cat.items.map((item, idx) => (
                                    <li key={idx}><ChevronRight size={14} /> {item}</li>
                                ))}
                            </ul>
                            <a href="#" className="hk-view-more">Shop now</a>
                        </div>
                    ))}
                </div>
            </section>

            <section className="hk-featured container">
                <div className="hk-section-title">
                    <h2>Best Sellers in Home & Kitchen</h2>
                    <a href="#">View all deals</a>
                </div>
                <div className="hk-products-grid">
                    {featuredProducts.map((prod, i) => (
                        <div key={i} className="hk-product-card">
                            <div className="hk-product-card__image">
                                <img src={prod.image} alt={prod.title} />
                            </div>
                            <div className="hk-product-card__info">
                                <h3 className="hk-product-title">{prod.title}</h3>
                                <div className="hk-rating">
                                    {[...Array(5)].map((_, idx) => (
                                        <Star key={idx} size={14} fill={idx < Math.floor(prod.rating) ? "#FFA41C" : "none"} color="#FFA41C" />
                                    ))}
                                    <span>{prod.rating}</span>
                                </div>
                                <div className="hk-price-box">
                                    <span className="hk-discount">-{prod.discount}</span>
                                    <span className="hk-price">{prod.price}</span>
                                </div>
                                <p className="hk-old-price">M.R.P: <span>{prod.oldPrice}</span></p>
                                <button className="hk-add-cart">Add to Cart</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="hk-banner container">
                <div className="hk-banner__box">
                    <div className="hk-banner__text">
                        <h3>Up to 60% off | Kitchen Appliances</h3>
                        <p>No Cost EMI | Up to ₹10,000 off on Exchange</p>
                        <button className="hk-btn-outline">Explore More</button>
                    </div>
                    <div className="hk-banner__image">
                        <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1600" alt="Kitchen Banner" />
                    </div>
                </div>
            </section>

            <SignInRecommendation />
        </div>
    );
};

export default HomeKitchen;
