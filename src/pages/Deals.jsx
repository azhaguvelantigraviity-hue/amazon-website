import { Clock, Filter, ChevronDown, Heart } from 'lucide-react';
import './Deals.css';

const Deals = () => {
    const filters = ["All Deals", "Mobiles", "Electronics", "Computers", "Home", "Fashion", "Books"];

    const deals = [
        {
            id: 1,
            title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400",
            discount: "25% off",
            price: "₹26,990",
            mrp: "₹34,990",
            tag: "Deal of the Day",
            endsIn: "08:45:12"
        },
        {
            id: 2,
            title: "Apple 2023 MacBook Pro Laptop M3 chip",
            image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400",
            discount: "15% off",
            price: "₹1,44,900",
            mrp: "₹1,69,900",
            tag: "Lightning Deal",
            endsIn: "02:15:45",
            claimed: 65
        },
        {
            id: 3,
            title: "Samsung Galaxy S24 Ultra 5G",
            image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=400",
            discount: "12% off",
            price: "₹1,29,999",
            mrp: "₹1,44,999",
            tag: "Top Deal",
            endsIn: "14:20:01"
        },
        {
            id: 4,
            title: "Logitech MX Master 3S Wireless Mouse",
            image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=400",
            discount: "30% off",
            price: "₹7,695",
            mrp: "₹10,995",
            tag: "Limited Time Deal",
            endsIn: "05:10:30"
        },
        {
            id: 5,
            title: "Dell 27-inch 4K UHD Monitor",
            image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=400",
            discount: "40% off",
            price: "₹24,990",
            mrp: "₹42,000",
            tag: "Deal of the Day",
            endsIn: "10:00:00"
        },
        {
            id: 6,
            title: "Kindle Paperwhite (16 GB)",
            image: "https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&q=80&w=400",
            discount: "20% off",
            price: "₹11,999",
            mrp: "₹14,999",
            tag: "Lightning Deal",
            endsIn: "03:30:15",
            claimed: 82
        }
    ];

    return (
        <div className="deals-page">
            <header className="deals-header">
                <div className="container deals-header__container">
                    <h1>Today's Deals</h1>
                    <p>Deals and Promotions</p>
                </div>
            </header>

            <section className="deals-filters container">
                <div className="filters-scroll">
                    {filters.map((filter, i) => (
                        <button key={i} className={`filter-chip ${i === 0 ? 'active' : ''}`}>
                            {filter}
                        </button>
                    ))}
                </div>
                <button className="filter-sort">
                    Sort by: Featured <ChevronDown size={14} />
                </button>
            </section>

            <section className="deals-grid container">
                {deals.map((deal) => (
                    <div key={deal.id} className="deal-card">
                        <div className="deal-card__img">
                            <img src={deal.image} alt={deal.title} />
                            <button className="wishlist-btn"><Heart size={20} /></button>
                        </div>
                        <div className="deal-card__content">
                            <div className="deal-tag">{deal.tag}</div>
                            <div className="deal-price-row">
                                <span className="deal-discount-badge">{deal.discount}</span>
                                <span className="deal-status">Ends in {deal.endsIn}</span>
                            </div>
                            <div className="deal-prices">
                                <span className="current-price">{deal.price}</span>
                                <span className="mrp-text">M.R.P: <span className="line-through">{deal.mrp}</span></span>
                            </div>
                            <h3 className="deal-title">{deal.title}</h3>

                            {deal.claimed !== undefined && (
                                <div className="deal-claimed">
                                    <div className="claimed-bar">
                                        <div className="claimed-progress" style={{ width: `${deal.claimed}%` }}></div>
                                    </div>
                                    <span>{deal.claimed}% claimed</span>
                                </div>
                            )}

                            <button className="add-to-cart-btn">Add to Cart</button>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default Deals;
