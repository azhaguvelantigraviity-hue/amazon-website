import { ChevronLeft, ChevronRight, Star, ArrowLeft } from 'lucide-react';
import { useRef, useState } from 'react';
import './Bestsellers.css';

const Bestsellers = () => {
    const [selectedCategory, setSelectedCategory] = useState(null);

    // Confirmed valid Pexels IDs for Jewellery
    const jewelleryPexelsIds = [
        1458867, 1543329, 2480687, 944053, 3682974, 1067586, 265906, 948431,
        2854000, 248077, 177332, 236243, 1191531, 2422265, 1120303, 1013732,
        1097246, 1353139, 2735970, 1458866, 174950, 1013731, 2034335, 1013728,
        1232338, 1105191, 1041113, 1013733, 1013730, 2072147
    ];

    const jewelleryKeywords = [
        "Gold Necklace", "Diamond Bracelet", "Sterling Silver Earrings", "Crystal Bangle",
        "Pearl Choker", "Gemstone Ring", "Oxidized Jewellery", "Temple Jewellery Set",
        "Bridal Nath", "Aesthetic Anklet", "Boho Statement Piece", "Minimalist Pendant",
        "Ethnic Earrings", "Party Wear Bracelet", "Sparkling Cuff", "Ruby Studded Set"
    ];

    // Generate 30 unique jewellery products with relevant images
    const jewelleryProducts = Array.from({ length: 30 }, (_, i) => {
        const pexelsId = jewelleryPexelsIds[i % jewelleryPexelsIds.length];
        return {
            id: i + 1,
            rank: i + 1,
            name: `${jewelleryKeywords[i % jewelleryKeywords.length]} ${i + 1} - Premium Quality Handcrafted Design for Women & Girls`,
            rating: (Math.random() * 0.5 + 4.0).toFixed(1),
            price: (Math.random() * 2000 + 199).toFixed(2),
            image: `https://images.pexels.com/photos/${pexelsId}/pexels-photo-${pexelsId}.jpeg?auto=compress&cs=tinysrgb&h=400`
        };
    });

    const categories = [
        {
            title: "Bestsellers in Jewellery",
            products: jewelleryProducts
        },
        {
            title: "Bestsellers in Beauty",
            products: [
                { id: 501, rank: 1, name: "Mamaearth Sandalwood & Saffron Face Wash", rating: 4.4, price: "329.00", image: "https://images.pexels.com/photos/3373739/pexels-photo-3373739.jpeg?auto=compress&cs=tinysrgb&w=400" },
                { id: 502, rank: 2, name: "Luxury Skin Hydrating Serum | Gentle Glow", rating: 4.5, price: "405.00", image: "https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=400" },
                { id: 503, rank: 3, name: "Aqua Barrier Sunscreen SPF 50+ Gel", rating: 4.3, price: "574.00", image: "https://images.pexels.com/photos/3373738/pexels-photo-3373738.jpeg?auto=compress&cs=tinysrgb&w=400" },
                { id: 504, rank: 4, name: "Organic Intensive Care Lip Balm", rating: 4.2, price: "217.00", image: "https://images.pexels.com/photos/3373737/pexels-photo-3373737.jpeg?auto=compress&cs=tinysrgb&w=400" },
            ]
        }
    ];

    const departments = [
        "Any Department", "Amazon Fresh", "Amazon Renewed", "App Store", "Baby Products",
        "Beauty", "Books", "Car & Motorbike", "Clothing & Accessories", "Computers & Accessories",
        "Electronics", "Garden & Outdoors", "Gift Cards", "Health & Personal Care", "Home & Kitchen"
    ];

    const scrollRefs = useRef([]);

    const scroll = (index, direction) => {
        const container = scrollRefs.current[index];
        if (container) {
            const scrollAmount = direction === 'left' ? -container.offsetWidth : container.offsetWidth;
            container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    const renderOverview = () => (
        <>
            {categories.map((cat, catIdx) => (
                <section key={catIdx} className="category-section">
                    <div className="category-header">
                        <h2>{cat.title}</h2>
                        <span
                            onClick={() => setSelectedCategory(cat)}
                            className="see-more-link"
                            style={{ cursor: 'pointer', color: '#007185', fontSize: '13px' }}
                        >
                            See More
                        </span>
                    </div>
                    <div className="carousel-wrapper">
                        <button className="scroll-btn left" onClick={() => scroll(catIdx, 'left')}>
                            <ChevronLeft size={20} />
                        </button>
                        <div
                            className="carousel-container"
                            ref={el => scrollRefs.current[catIdx] = el}
                        >
                            {cat.products.map((product) => (
                                <div key={product.id} className="bestseller-card">
                                    <div className="rank-badge">#{product.rank}</div>
                                    <div className="product-image">
                                        <img src={product.image} alt={product.name} />
                                    </div>
                                    <div className="product-info">
                                        <h3 className="product-name">{product.name}</h3>
                                        <div className="product-rating">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={14}
                                                    fill={i < Math.floor(product.rating) ? "#ffa41c" : "transparent"}
                                                    color="#ffa41c"
                                                />
                                            ))}
                                            <span className="rating-count">1,245</span>
                                        </div>
                                        <div className="product-price">
                                            <span className="price-symbol">₹</span>
                                            <span className="price-whole">{product.price}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="scroll-btn right" onClick={() => scroll(catIdx, 'right')}>
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </section>
            ))}
        </>
    );

    const renderCategoryView = () => {
        const allItems = selectedCategory.products;

        return (
            <div className="bestsellers-detail-view">
                <button className="back-btn" onClick={() => setSelectedCategory(null)}>
                    <ArrowLeft size={18} /> Back to Bestsellers
                </button>
                <h2>{selectedCategory.title}</h2>
                <div className="bestsellers-grid">
                    {allItems.map((product) => (
                        <div key={product.id} className="bestseller-card detail-card">
                            <div className="rank-badge">#{product.rank}</div>
                            <div className="product-image">
                                <img src={product.image} alt={product.name} />
                            </div>
                            <div className="product-info">
                                <h3 className="product-name">{product.name}</h3>
                                <div className="product-rating">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={14}
                                            fill={i < Math.floor(product.rating) ? "#ffa41c" : "transparent"}
                                            color="#ffa41c"
                                        />
                                    ))}
                                    <span className="rating-count">1,245</span>
                                </div>
                                <div className="product-price">
                                    <span className="price-symbol">₹</span>
                                    <span className="price-whole">{product.price}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="bestsellers-page">
            <div className="bestsellers-hero">
                <div className="container hero-content">
                    <div className="hero-text">
                        <span className="hero-badge">Curated Collection</span>
                        <h1>Amazon Bestsellers</h1>
                        <p>Discover our most popular products based on sales. From high-end electronics to daily essentials, these are the items our customers love most. Updated frequently with the latest trends.</p>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <span className="stat-value">1M+</span>
                                <span className="stat-label">Happy Customers</span>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <span className="stat-value">50+</span>
                                <span className="stat-label">Categories</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container bestsellers-container">

                <aside className="bestsellers-sidebar">
                    <h3>Any Department</h3>
                    <ul>
                        {departments.map((dept, i) => (
                            <li key={i} className={i === 0 ? "active" : ""}>{dept}</li>
                        ))}
                    </ul>
                </aside>

                <main className="bestsellers-content">
                    {selectedCategory ? renderCategoryView() : renderOverview()}

                    {!selectedCategory && (
                        <div className="personalized-recommendations">
                            <h3>See personalized recommendations</h3>
                            <button className="sign-in-btn">Sign in</button>
                            <p>New customer? <a href="#">Start here.</a></p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Bestsellers;
