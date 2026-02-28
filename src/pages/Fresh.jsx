import React from 'react';
import './Fresh.css';
import freshHero from '../assets/make-money/fresh_hero.png';
import galaApples from '../assets/make-money/gala_apples.png';


const Fresh = () => {
    const groceryCategories = [
        { name: 'Fruits & Vegetables', icon: '🍎' },
        { name: 'Dairy & Bread', icon: '🥛' },
        { name: 'Eggs, Meat & Fish', icon: '🥩' },
        { name: 'Cooking Essentials', icon: '🍚' },
        { name: 'Snacks & Drinks', icon: '🥤' },
        { name: 'Household Supplies', icon: '🧹' },
        { name: 'Personal Care', icon: '🧴' },
        { name: 'Breakfast Store', icon: '🥣' }
    ];

    const products = [
        { id: 1, name: 'Fresh Gala Apples, 1kg', price: 180, image: galaApples },
        { id: 2, name: 'Whole Milk, 1L', price: 65, image: 'https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg?auto=compress&cs=tinysrgb&w=400' },
        { id: 3, name: 'Organic Bananas, 500g', price: 45, image: 'https://images.pexels.com/photos/2870882/pexels-photo-2870882.jpeg?auto=compress&cs=tinysrgb&w=400' },
        { id: 4, name: 'Brown Bread, 400g', price: 50, image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400' },
        { id: 5, name: 'Unsalted Butter, 100g', price: 55, image: 'https://images.pexels.com/photos/5946623/pexels-photo-5946623.jpeg?auto=compress&cs=tinysrgb&w=400' }
    ];



    return (
        <div className="fresh-page">
            <div className="fresh-hero">
                <img src={freshHero} alt="Amazon Fresh Hero" className="fresh-hero__img" />
                <div className="fresh-hero__overlay">
                    <div className="container">
                        <h1 className="fresh-hero__logo">amazon<span>fresh</span></h1>
                        <h2>Groceries delivered in 2 hours</h2>
                        <p>Quality products at great prices, delivered to your door.</p>
                        <button className="fresh-hero__btn">Shop Now</button>
                    </div>
                </div>
            </div>

            <div className="container fresh-content">
                <section className="fresh-delivery-info">
                    <div className="info-card">
                        <span className="info-icon">⚡</span>
                        <div>
                            <h4>2-hour delivery</h4>
                            <p>Choose a convenient delivery slot.</p>
                        </div>
                    </div>
                    <div className="info-card">
                        <span className="info-icon">💎</span>
                        <div>
                            <h4>Quality guaranteed</h4>
                            <p>Hand-picked for freshness you can trust.</p>
                        </div>
                    </div>
                    <div className="info-card">
                        <span className="info-icon">📦</span>
                        <div>
                            <h4>Wide range</h4>
                            <p>Over 5,000 products to choose from.</p>
                        </div>
                    </div>
                </section>

                <section className="fresh-categories">
                    <h3>Shop by Category</h3>
                    <div className="fresh-categories__grid">
                        {groceryCategories.map((cat, index) => (
                            <div key={index} className="fresh-category-card">
                                <div className="fresh-category-icon">{cat.icon}</div>
                                <p>{cat.name}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="fresh-trending">
                    <h3>Trending in Groceries</h3>
                    <div className="fresh-products-grid">
                        {products.map(product => (
                            <div key={product.id} className="fresh-product-card">
                                <div className="fresh-product-img">
                                    <img src={product.image} alt={product.name} />
                                </div>
                                <div className="fresh-product-details">
                                    <h4>{product.name}</h4>
                                    <p className="fresh-price">₹{product.price}</p>
                                    <button className="amazon-button">Add to Cart</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="fresh-deals">
                    <div className="fresh-deals-banner">
                        <h3>Super Saver Deals</h3>
                        <p>Up to 50% off on monthly essentials. Limited time offer!</p>
                        <button className="amazon-button">View All Deals</button>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Fresh;
