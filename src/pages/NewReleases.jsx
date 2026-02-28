import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import SignInRecommendation from '../components/SignInRecommendation';
import './NewReleases.css';

const NewReleases = () => {
    const [selectedCategory, setSelectedCategory] = useState(null);

    const departments = [
        "Any Department", "Amazon Fresh", "Amazon Renewed", "App Store",
        "Baby Products", "Beauty", "Books", "Clothing & Accessories",
        "Computers & Accessories", "Electronics", "Garden & Outdoors",
        "Health & Personal Care", "Home & Kitchen", "Home Improvement",
        "Jewellery", "Kindle Store", "Movies & TV Shows", "Music",
        "Musical Instruments", "Office Products", "Pet Supplies",
        "Shoes & Handbags", "Sports, Fitness & Outdoors", "Toys & Games", "Video Games",
        "Watches"
    ];

    const sections = [
        {
            title: "Hot New Releases in Bags, Wallets and Luggage",
            products: [
                { id: 1, rank: "#1", title: "Fabsala 35 Litre For Men/Women Laptop Backpack", image: "https://images.pexels.com/photos/1294731/pexels-photo-1294731.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.1, reviews: "89", price: "₹649.00" },
                { id: 2, rank: "#2", title: "Prothoe Reusable Cotton Vegetable Bags for Fridge", image: "https://images.pexels.com/photos/3985062/pexels-photo-3985062.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.3, reviews: "17", price: "₹249.00" },
                { id: 3, rank: "#3", title: "Walkent Lifezone Precision Fashion 48 Litre Unisex Duffel Bag", image: "https://images.pexels.com/photos/1031955/pexels-photo-1031955.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.4, reviews: "52", price: "₹1,631.00" },
                { id: 4, rank: "#4", title: "ADERA-Uv Travel Mini Folding Ultra Compact UV Umbrella", image: "https://images.pexels.com/photos/1741644/pexels-photo-1741644.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.0, reviews: "103", price: "₹452.00" }
            ]
        },
        {
            title: "Hot New Releases in Home Improvement",
            products: [
                { id: 5, rank: "#1", title: "Lifelong LLM234 Air Fryer for Home | 2.5L Capacity", image: "https://images.pexels.com/photos/5946153/pexels-photo-5946153.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.2, reviews: "1,245", price: "₹2,699.00" },
                { id: 6, rank: "#2", title: "Acnos Set of Self-Adhesive Bathroom Shelf for Wall Storage", image: "https://images.pexels.com/photos/4239113/pexels-photo-4239113.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.1, reviews: "125", price: "₹349.00" },
                { id: 7, rank: "#3", title: "Pigeon Amaze Plus Electric Kettle (1.5 L)", image: "https://images.pexels.com/photos/5946116/pexels-photo-5946116.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.0, reviews: "8,932", price: "₹625.00" },
                { id: 8, rank: "#4", title: "Modi Microfibre Cleaning Cloth 1200 GSM Non Scratch", image: "https://images.pexels.com/photos/544961/pexels-photo-544961.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.4, reviews: "56", price: "₹199.00" }
            ]
        },
        {
            title: "Hot New Releases in Home & Kitchen",
            products: [
                { id: 9, rank: "#1", title: "Solimo 100% Cotton 144 TC Bedsheet", image: "https://images.pexels.com/photos/7194435/pexels-photo-7194435.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.3, reviews: "3,110", price: "₹799.00" },
                { id: 10, rank: "#2", title: "Milton Premium Flask 1000ml", image: "https://images.pexels.com/photos/6023348/pexels-photo-6023348.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.1, reviews: "1,542", price: "₹542.00" },
                { id: 11, rank: "#3", title: "Butterfly Smart Mixer Grinder, 750W", image: "https://images.pexels.com/photos/5946151/pexels-photo-5946151.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.2, reviews: "2,100", price: "₹2,899.00" },
                { id: 12, rank: "#4", title: "Pigeon BY Gandhi Non-Stick Cookware Set", image: "https://images.pexels.com/photos/5946115/pexels-photo-5946115.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.0, reviews: "4,213", price: "₹1,299.00" }
            ]
        },
        {
            title: "Hot New Releases in Toys & Games",
            products: [
                { id: 13, rank: "#1", title: "Skillmatics Foil Fun - Animal Kingdom", image: "https://images.pexels.com/photos/159538/toy-figures-horse-farm-159538.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.5, reviews: "952", price: "₹349.00" },
                { id: 14, rank: "#2", title: "Smartivity Hydraulic Crane STEM Toy", image: "https://images.pexels.com/photos/3663060/pexels-photo-3663060.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.6, reviews: "2,142", price: "₹599.00" },
                { id: 15, rank: "#3", title: "Einstein Box Science Experiment Kit for Kids", image: "https://images.pexels.com/photos/6256249/pexels-photo-6256249.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.4, reviews: "1,321", price: "₹699.00" },
                { id: 16, rank: "#4", title: "Fisher-Price Stacking Rings Infant Toy", image: "https://images.pexels.com/photos/161477/rings-wood-toy-stacked-161477.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.7, reviews: "5,842", price: "₹299.00" }
            ]
        },
        {
            title: "Hot New Releases in Clothing & Accessories",
            products: [
                { id: 17, rank: "#1", title: "ANNI DESIGNER Women's Rayon Printed Anarkali Kurta", image: "https://images.pexels.com/photos/934063/pexels-photo-934063.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.0, reviews: "2,431", price: "₹499.00" },
                { id: 18, rank: "#2", title: "EYEBOGLER Regular Fit Men's Polo Neck T-Shirt", image: "https://images.pexels.com/photos/428333/pexels-photo-428333.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.1, reviews: "1,542", price: "₹349.00" },
                { id: 19, rank: "#3", title: "Lymio Men's Regular Fit Half Sleeve T-Shirt", image: "https://images.pexels.com/photos/1018911/pexels-photo-1018911.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 3.9, reviews: "952", price: "₹299.00" },
                { id: 20, rank: "#4", title: "Symbol Men's Regular Fit Casual Shirt", image: "https://images.pexels.com/photos/2249249/pexels-photo-2249249.jpeg?auto=compress&cs=tinysrgb&w=400", rating: 4.2, reviews: "3,110", price: "₹799.00" }
            ]
        }
    ];

    const renderOverview = () => (
        <>
            <h1>Amazon Hot New Releases</h1>
            <p className="nr-subtitle">Our best-selling new and future releases. Updated frequently.</p>

            {sections.map((section, i) => (
                <div key={i} className="nr-section">
                    <div className="nr-section-header">
                        <h2>{section.title}</h2>
                        <div className="nr-section-meta">
                            <span
                                onClick={() => setSelectedCategory(section)}
                                className="see-more"
                                style={{ cursor: 'pointer' }}
                            >
                                See More
                            </span>
                            <span className="page-indicator">Page 1 of 2</span>
                        </div>
                    </div>
                    <div className="nr-carousel-wrapper">
                        <button className="nr-nav-btn prev"><ChevronLeft size={24} /></button>
                        <div className="nr-carousel">
                            {section.products.slice(0, 4).map((prod) => (
                                <div key={prod.id} className="nr-product-card">
                                    <div className="nr-product-image">
                                        <div className="nr-rank-badge">{prod.rank}</div>
                                        <img src={prod.image} alt={prod.title} />
                                    </div>
                                    <div className="nr-product-info">
                                        <h3 className="nr-product-title">{prod.title}</h3>
                                        <div className="nr-rating">
                                            {[...Array(5)].map((_, idx) => (
                                                <Star key={idx} size={14} fill={idx < Math.floor(prod.rating) ? "#FFA41C" : "none"} color="#FFA41C" />
                                            ))}
                                            <span className="nr-reviews">{prod.reviews}</span>
                                        </div>
                                        <p className="nr-price">{prod.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="nr-nav-btn next"><ChevronRight size={24} /></button>
                    </div>
                </div>
            ))}
        </>
    );

    const renderCategoryView = () => {
        // Generate 32 extra items (total 36) for the selected category
        const extraItems = Array.from({ length: 32 }, (_, i) => ({
            id: 100 + i,
            rank: `#${i + 5}`,
            title: `${selectedCategory.title.replace('Hot New Releases in ', '')} Premium Item ${i + 1}`,
            image: `https://images.pexels.com/photos/${1000000 + (i * 10000)}/pexels-photo-${1000000 + (i * 10000)}.jpeg?auto=compress&cs=tinysrgb&w=400`,
            rating: (Math.random() * 1.5 + 3.5).toFixed(1),
            reviews: Math.floor(Math.random() * 5000 + 100).toLocaleString(),
            price: `₹${(Math.random() * 5000 + 500).toFixed(2)}`
        }));

        const allItems = [...selectedCategory.products, ...extraItems];

        return (
            <div className="nr-detail-view">
                <button className="back-btn" onClick={() => setSelectedCategory(null)}>
                    <ArrowLeft size={18} /> Back to Hot New Releases
                </button>
                <h1>{selectedCategory.title}</h1>
                <p className="nr-subtitle">Showing {allItems.length} items</p>

                <div className="nr-grid">
                    {allItems.map((prod) => (
                        <div key={prod.id} className="nr-product-card detail-card">
                            <div className="nr-product-image">
                                <div className="nr-rank-badge">{prod.rank}</div>
                                <img src={prod.image} alt={prod.title} />
                            </div>
                            <div className="nr-product-info">
                                <h3 className="nr-product-title">{prod.title}</h3>
                                <div className="nr-rating">
                                    {[...Array(5)].map((_, idx) => (
                                        <Star key={idx} size={14} fill={idx < Math.floor(prod.rating) ? "#FFA41C" : "none"} color="#FFA41C" />
                                    ))}
                                    <span className="nr-reviews">{prod.reviews}</span>
                                </div>
                                <p className="nr-price">{prod.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="new-releases-page">
            <div className="nr-subnav">
                <ul className="container">
                    <li>Bestsellers</li>
                    <li className="active">Hot New Releases</li>
                    <li>Movers and Shakers</li>
                    <li>Most Wished For</li>
                    <li>Most Gifted</li>
                </ul>
            </div>

            <div className="container nr-layout">
                <aside className="nr-sidebar">
                    <h3>Any Department</h3>
                    <ul>
                        {departments.map((dept, i) => (
                            <li key={i} className={i === 0 ? "active" : ""}>{dept}</li>
                        ))}
                    </ul>
                </aside>

                <main className="nr-main">
                    {selectedCategory ? renderCategoryView() : renderOverview()}
                </main>
            </div>

            <SignInRecommendation />
        </div>
    );
};


export default NewReleases;
