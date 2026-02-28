import { Link } from 'react-router-dom';
import { Search, ChevronDown } from 'lucide-react';
import './AboutAmazon.css';

const AboutAmazon = () => {
    return (
        <div className="about-amazon">
            {/* Top Navigation */}
            <div className="about-nav">
                <div className="about-nav-container">
                    <Link to="/about-amazon" className="about-logo">
                        <span className="logo-text">amazon</span>
                    </Link>

                    <div className="about-search-container">
                        <Search size={18} className="search-icon" />
                        <input type="text" placeholder="Search" className="about-search-input" />
                    </div>

                    <div className="about-nav-links">
                        <div className="nav-dropdown">
                            <span className="nav-item">Who We Are <ChevronDown size={14} className="dropdown-icon" /></span>
                        </div>
                        <div className="nav-dropdown">
                            <span className="nav-item">What We Do <ChevronDown size={14} className="dropdown-icon" /></span>
                        </div>
                        <div className="nav-dropdown">
                            <span className="nav-item">Our Workplace <ChevronDown size={14} className="dropdown-icon" /></span>
                        </div>
                        <div className="nav-dropdown">
                            <span className="nav-item">Our Impact <ChevronDown size={14} className="dropdown-icon" /></span>
                        </div>
                        <div className="nav-dropdown">
                            <span className="nav-item">Our Planet <ChevronDown size={14} className="dropdown-icon" /></span>
                        </div>
                        <div className="nav-divider"></div>
                        <Link to="#" className="nav-item">Follow Us <ChevronDown size={14} style={{ transform: 'rotate(-90deg)' }} className="dropdown-icon" /></Link>
                        <Link to="#" className="nav-item subscribe-btn">
                            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="mail-icon">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                <polyline points="22,6 12,13 2,6"></polyline>
                            </svg>
                            Subscribe
                        </Link>
                        <div className="nav-divider"></div>
                        <div className="nav-dropdown language-selector">
                            <img src="https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/30px-Flag_of_India.svg.png" alt="IN" className="flag-icon" />
                            <span className="nav-item">EN <ChevronDown size={14} className="dropdown-icon" /></span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Banner Section */}
            <div className="about-announcement-banner">
                <div className="about-banner-inner">
                    <span className="banner-text">Meet the 50 Indian D2C brands selected for Amazon Propel Season 5</span>
                    <Link to="#" className="banner-read-more">Read more</Link>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="about-main-grid">

                {/* Left Column: Newsfeed */}
                <div className="about-col-left">
                    <div className="col-header">NEWSFEED</div>

                    <div className="newsfeed-item">
                        <Link to="#">Mirzapur: The Movie set to release on 4 September</Link>
                        <span className="news-date">3 February 2026</span>
                    </div>

                    <div className="newsfeed-item">
                        <Link to="#">How Amazon is building an Operations infrastructure that puts people first</Link>
                        <span className="news-date">23 January 2026</span>
                    </div>

                    <div className="newsfeed-item border-none">
                        <Link to="#">How Amazon is supporting India's Atmanirbhar Bharat vision</Link>
                        <span className="news-date">10 January 2026</span>
                    </div>
                </div>

                {/* Center Column: Hero Image */}
                <div className="about-col-center">
                    <img src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=800&auto=format&fit=crop" alt="Drip irrigation" className="center-hero-img" />
                </div>

                {/* Right Column: Top Stories */}
                <div className="about-col-right">
                    <div className="col-header">TOP STORIES</div>

                    <div className="top-story-item">
                        <img src="https://images.unsplash.com/photo-1547147607-4c4c23db8cbf?w=200&auto=format&fit=crop" alt="Dancer" className="story-img" />
                        <Link to="#">At Amazon, your passions don't compete with your work—they enhance it</Link>
                    </div>

                    <div className="top-story-item border-none">
                        <img src="https://images.unsplash.com/photo-1582845607675-01bd9b068038?w=200&auto=format&fit=crop" alt="Holi" className="story-img" />
                        <Link to="#">Shop for Holi 2026 on Amazon: AI tools, eco-friendly colours, pool party essentials, and fast delivery</Link>
                    </div>
                </div>
            </div>

            {/* Sub-footer specific to About */}
            <div className="about-footer">
                <div className="about-footer-container">
                    <div className="footer-logo">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" />
                    </div>
                    <div className="footer-links-grid">
                        <div className="link-column">
                            <Link to="#">Amazon News</Link>
                            <Link to="#">Amazon.in</Link>
                            <Link to="#">Careers</Link>
                        </div>
                        <div className="link-column">
                            <Link to="#">Press Center</Link>
                            <Link to="#">Investor Relations</Link>
                            <Link to="#">Facts about Amazon</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutAmazon;
