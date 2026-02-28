import { Star, ChevronRight, ChevronLeft, Search } from 'lucide-react';
import { useRef } from 'react';
import './Fashion.css';

const Fashion = () => {
    const subCategories = [
        "Women", "Men", "Kids", "Bags & Luggage", "Sportswear", "Sales & Deals"
    ];

    const categoryBubbles = [
        { name: "Men's clothing", image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=300" },
        { name: "Women's clothing", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300" },
        { name: "Kids' Fashion", image: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=300" },
        { name: "Footwear", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300" },
        { name: "Luggage & Bags", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300" },
        { name: "Jewellery", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300" },
        { name: "Watches", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300" },
        { name: "Beauty", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300" },
        { name: "Handbags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300" },
        { name: "Eyewear", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300" }
    ];

    const products = [
        { id: 1, name: "Safari Thorntium 35L Laptop Backpack for Men & Women", price: "799", originalPrice: "2100", discount: "62% off", rating: 4.2, reviews: "15,849", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400" },
        { id: 2, name: "RE' EQUIL Radiance & Skin Brightening Moisturizer", price: "247", originalPrice: "350", discount: "29% off", rating: 4.1, reviews: "2,467", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400" },
        { id: 3, name: "BIOTIQUE Bio Papaya Visibly Flawless Skin Face Wash", price: "171", originalPrice: "210", discount: "19% off", rating: 4.3, reviews: "12,945", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400" },
        { id: 4, name: "Nivea Pearl & Beauty Deodorant Roll On, 50ml", price: "179", originalPrice: "220", discount: "19% off", rating: 4.4, reviews: "8,945", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400" },
        { id: 5, name: "Men's Regular Fit Cotton Blend Casual Shirt", price: "499", originalPrice: "1299", discount: "62% off", rating: 4.0, reviews: "1,245", image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=400" },
        { id: 6, name: "Women's Printed Cotton Kurta Set with Dupatta", price: "699", originalPrice: "1999", discount: "65% off", rating: 4.1, reviews: "3,456", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400" }
    ];

    const bankOffers = [
        { bank: "HSBC", offer: "Up to ₹1,750 Instant Discount" },
        { bank: "Kotak", offer: "10% Instant Discount" },
        { bank: "PNB", offer: "10% Instant Discount" },
        { bank: "ICICI", offer: "5% Instant Discount" }
    ];

    const bubbleScrollRef = useRef(null);

    const scrollBubbles = (direction) => {
        if (bubbleScrollRef.current) {
            const scrollAmount = direction === 'left' ? -200 : 200;
            bubbleScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <div className="fashion-page">
            <div className="fashion-nav">
                <div className="container fashion-nav-container">
                    <span className="fashion-nav-title">Amazon Fashion</span>
                    <ul className="fashion-nav-links">
                        {subCategories.map((cat, i) => (
                            <li key={i}>{cat} <ChevronRight size={14} className="chevron" /></li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="container fashion-categories-bubbles">
                <button className="bubble-scroll-btn left" onClick={() => scrollBubbles('left')}><ChevronLeft /></button>
                <div className="bubbles-container" ref={bubbleScrollRef}>
                    {categoryBubbles.map((bubble, i) => (
                        <div key={i} className="category-bubble">
                            <div className="bubble-image">
                                <img src={bubble.image} alt={bubble.name} />
                            </div>
                            <span>{bubble.name}</span>
                        </div>
                    ))}
                </div>
                <button className="bubble-scroll-btn right" onClick={() => scrollBubbles('right')}><ChevronRight /></button>
            </div>

            <div className="container fashion-hero">
                <div className="hero-banner">
                    <div className="hero-text">
                        <span>Get up to 20% cashback*</span>
                        <button className="sign-in-now">Sign in now</button>
                    </div>
                </div>
                <div className="promo-grid">
                    <div className="promo-item">
                        <img src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800" alt="Promo" />
                        <div className="promo-overlay">
                            <h3>Under ₹499</h3>
                            <p>Men's clothing</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container bank-offers-grid">
                {bankOffers.map((offer, i) => (
                    <div key={i} className="bank-offer-card">
                        <span className="bank-name">{offer.bank}</span>
                        <p>{offer.offer}</p>
                    </div>
                ))}
            </div>

            <div className="container fashion-main">
                <aside className="fashion-sidebar">
                    <div className="filter-section">
                        <h4>Department</h4>
                        <ul>
                            <li><input type="checkbox" defaultChecked /> All</li>
                            <li><input type="checkbox" /> Baby</li>
                            <li><input type="checkbox" /> Bags, Wallets and Luggage</li>
                        </ul>
                    </div>
                    <div className="filter-section">
                        <h4>Brands</h4>
                        <ul>
                            <li><input type="checkbox" /> Safari</li>
                            <li><input type="checkbox" /> Skybags</li>
                            <li><input type="checkbox" /> Aristocrat</li>
                        </ul>
                    </div>
                </aside>

                <main className="fashion-products">
                    <div className="products-grid">
                        {products.map((product) => (
                            <div key={product.id} className="fashion-product-card">
                                <div className="p-image-wrapper">
                                    <img src={product.image} alt={product.name} />
                                    <button className="add-to-cart-quick">+</button>
                                </div>
                                <div className="p-info">
                                    <span className="p-discount">{product.discount} Limited time deal</span>
                                    <h3 className="p-name">{product.name}</h3>
                                    <div className="p-rating">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "#ffa41c" : "transparent"} color="#ffa41c" />
                                        ))}
                                        <span className="p-reviews">{product.reviews}</span>
                                    </div>
                                    <div className="p-price-row">
                                        <span className="p-price">₹{product.price}</span>
                                        <span className="p-original">M.R.P: ₹{product.originalPrice}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Fashion;
