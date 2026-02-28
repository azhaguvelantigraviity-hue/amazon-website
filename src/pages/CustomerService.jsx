import { Package, RefreshCw, MapPin, ShieldCheck, CreditCard, User, HelpCircle, Search, ChevronRight } from 'lucide-react';
import './CustomerService.css';

const CustomerService = () => {
    const helpActions = [
        { icon: <Package size={40} />, title: "Your Orders", desc: "Track packages, edit or cancel orders" },
        { icon: <RefreshCw size={40} />, title: "Returns and Refunds", desc: "Return or exchange items, print return mailing labels" },
        { icon: <MapPin size={40} />, title: "Manage Addresses", desc: "Update your addresses; add address, landmark details" },
        { icon: <ShieldCheck size={40} />, title: "Manage Prime", desc: "View your benefits; membership details" },
        { icon: <CreditCard size={40} />, title: "Payment Settings", desc: "Add or edit payment methods; change expired debit or credit card" },
        { icon: <User size={40} />, title: "Account Settings", desc: "Change your email or password; update login information" },
        { icon: <HelpCircle size={40} />, title: "Digital Services and Device Support", desc: "Find device help and support; troubleshoot device issues" }
    ];

    const helpTopics = [
        "Recommended Topics",
        "Shipping & Delivery",
        "Returns, Refunds, Replacement",
        "Ordering",
        "Managing Your Account",
        "Amazon Prime",
        "Payments & Pricing",
        "Amazon Pay",
        "Product Troubleshooting",
        "Amazon Bazaar",
        "Devices & Digital Services (D2S)",
        "More Help (D2S)",
        "Amazon Business",
        "Other Topics & More Help",
        "Self Service"
    ];

    return (
        <div className="customer-service-page">
            <div className="container">
                <div className="cs-alerts">
                    <div className="cs-alert">
                        <span className="alert-icon">⚠️</span>
                        <p>You can view the content of this page in your preferred language, by clicking <a href="#">here</a>. For detailed steps on how to change your language settings, see our <a href="#">Help page</a>.</p>
                    </div>
                    <div className="cs-alert">
                        <span className="alert-icon">⚠️</span>
                        <p>For information on our live sale events, including promotions, deals, cashbacks, and quick solutions, refer to our Help page on <a href="#">Sale Events</a>.</p>
                    </div>
                </div>

                <header className="cs-header">
                    <h1>Hello. What can we help you with?</h1>
                </header>

                <section className="cs-actions-grid">
                    <h2>Some things you can do here</h2>
                    <div className="actions-grid">
                        {helpActions.map((action, i) => (
                            <div key={i} className="action-card">
                                <div className="action-card__icon">{action.icon}</div>
                                <div className="action-card__content">
                                    <h3>{action.title}</h3>
                                    <p>{action.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="cs-search">
                    <h3>Find more solutions <span className="search-hint">Type something like, "question about a charge"</span></h3>
                    <div className="search-input-wrapper">
                        <Search className="search-icon" size={20} />
                        <input type="text" placeholder="" />
                    </div>
                </section>

                <hr className="cs-divider" />

                <section className="cs-browse">
                    <h2>Browse Help Topics</h2>
                    <div className="browse-layout">
                        <div className="browse-sidebar">
                            {helpTopics.map((topic, i) => (
                                <div key={i} className={`topic-item ${i === 0 ? 'active' : ''}`}>
                                    {topic}
                                    {i === 0 && <ChevronRight size={16} />}
                                </div>
                            ))}
                        </div>
                        <div className="browse-content">
                            <div className="content-section">
                                <h3>Learn how to...</h3>
                                <ul>
                                    <li><a href="#">Tracking your Package</a></li>
                                    <li><a href="#">Shipping and Delivery</a></li>
                                    <li><a href="#">Undeliverable Packages</a></li>
                                    <li><a href="#">Damaged and Defective Products - FAQ</a></li>
                                    <li><a href="#">Accepted Payment Methods</a></li>
                                    <li><a href="#">Amazon Pay Gift Cards</a></li>
                                    <li><a href="#">Returns, Replacements and Refunds</a></li>
                                    <li><a href="#">More Support Options</a></li>
                                </ul>
                            </div>
                            <div className="content-section">
                                <h3>Try it Yourself</h3>
                                <div className="action-buttons">
                                    <button className="cs-btn">Manage Your Returns</button>
                                    <button className="cs-btn">Check the Status of your Refund</button>
                                    <button className="cs-btn">Change Your Language Preference</button>
                                    <button className="cs-btn">Sign Up for Amazon Prime</button>
                                    <button className="cs-btn">View Amazon Pay Transactions</button>
                                    <button className="cs-btn">Manage Your Payment Methods</button>
                                    <button className="cs-btn">Product Troubleshooting - All Help Topics</button>
                                    <button className="cs-btn">Self-Service Video Library</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default CustomerService;
