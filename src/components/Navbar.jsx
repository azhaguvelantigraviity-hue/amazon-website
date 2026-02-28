import { Search, ShoppingCart, User, MapPin, Menu, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from './Sidebar';
import LocationModal from './LocationModal';
import './Navbar.css';

const Navbar = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isLocationOpen, setIsLocationOpen] = useState(false);
    const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);

    return (
        <>
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            <LocationModal isOpen={isLocationOpen} onClose={() => setIsLocationOpen(false)} />
            <nav className="navbar">
                <div className="navbar__top">
                    <div className="container navbar__container">
                        <Link to="/" className="navbar__logo">
                            <span className="navbar__logo-text">amazon</span>
                            <span className="navbar__logo-dot">.in</span>
                        </Link>

                        <div className="navbar__location" onClick={() => setIsLocationOpen(true)} style={{ cursor: 'pointer' }}>
                            <MapPin size={18} />
                            <div className="navbar__location-text">
                                <span className="navbar__text-small">Delivering to Mumbai 400001</span>
                                <span className="navbar__text-bold">Update location</span>
                            </div>
                        </div>

                        <div className="navbar__search">
                            <select className="navbar__search-select">
                                <option value="search-alias=aps">All Categories</option>
                                <option value="search-alias=alexa-skills">Alexa Skills</option>
                                <option value="search-alias=amazon-devices">Amazon Devices</option>
                                <option value="search-alias=fashion">Amazon Fashion</option>
                                <option value="search-alias=fresh">Amazon Fresh</option>
                                <option value="search-alias=amazon-pharmacy">Amazon Pharmacy</option>
                                <option value="search-alias=appliances">Appliances</option>
                                <option value="search-alias=mobile-apps">Apps & Games</option>
                                <option value="search-alias=audible">Audible Audiobooks</option>
                                <option value="search-alias=baby">Baby</option>
                                <option value="search-alias=beauty">Beauty</option>
                                <option value="search-alias=stripbooks">Books</option>
                                <option value="search-alias=automotive">Car & Motorbike</option>
                                <option value="search-alias=apparel">Clothing & Accessories</option>
                                <option value="search-alias=collectibles">Collectibles</option>
                                <option value="search-alias=computers">Computers & Accessories</option>
                                <option value="search-alias=todays-deals">Deals</option>
                                <option value="search-alias=electronics">Electronics</option>
                                <option value="search-alias=furniture">Furniture</option>
                                <option value="search-alias=lawngarden">Garden & Outdoors</option>
                                <option value="search-alias=gift-cards">Gift Cards</option>
                                <option value="search-alias=grocery">Grocery & Gourmet Foods</option>
                                <option value="search-alias=hpc">Health & Personal Care</option>
                                <option value="search-alias=home-improvement">Home & Kitchen</option>
                                <option value="search-alias=industrial">Industrial & Scientific</option>
                                <option value="search-alias=jewelry">Jewellery</option>
                                <option value="search-alias=digital-text">Kindle Store</option>
                                <option value="search-alias=luggage">Luggage & Bags</option>
                                <option value="search-alias=luxury-beauty">Luxury Beauty</option>
                                <option value="search-alias=dvd">Movies & TV Shows</option>
                                <option value="search-alias=digital-music">Music</option>
                                <option value="search-alias=musical-instruments">Musical Instruments</option>
                                <option value="search-alias=office-products">Office Products</option>
                                <option value="search-alias=pets">Pet Supplies</option>
                                <option value="search-alias=instant-video">Prime Video</option>
                                <option value="search-alias=shoes">Shoes & Handbags</option>
                                <option value="search-alias=software">Software</option>
                                <option value="search-alias=sporting">Sports, Fitness & Outdoors</option>
                                <option value="search-alias=tools">Tools & Home Improvement</option>
                                <option value="search-alias=toys">Toys & Games</option>
                                <option value="search-alias=videogames">Video Games</option>
                                <option value="search-alias=watches">Watches</option>
                            </select>
                            <input type="text" className="navbar__search-input" placeholder="Search Amazon.in" />
                            <button className="navbar__search-button">
                                <Search size={22} />
                            </button>
                        </div>

                        <div className="navbar__nav">
                            <div
                                className="navbar__language"
                                style={{ cursor: 'pointer', position: 'relative' }}
                                onMouseEnter={() => setIsLanguageMenuOpen(true)}
                                onMouseLeave={() => setIsLanguageMenuOpen(false)}
                            >
                                <img src="https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/20px-Flag_of_India.svg.png" alt="IN Flag" className="navbar__language-flag" />
                                <span className="navbar__text-bold">EN</span>
                                <ChevronDown size={14} style={{ marginLeft: '2px', color: '#a7acb2' }} />

                                {isLanguageMenuOpen && (
                                    <div className="navbar__language-dropdown">
                                        <div className="navbar__dropdown-pointer"></div>
                                        <div className="navbar__dropdown-content">
                                            <div className="lang-section">
                                                <label className="lang-option selected">
                                                    <input type="radio" name="language" defaultChecked />
                                                    <span className="radio-custom"></span>
                                                    <span>English - EN</span>
                                                </label>
                                            </div>
                                            <div className="lang-divider"></div>
                                            <div className="lang-section">
                                                <label className="lang-option">
                                                    <input type="radio" name="language" />
                                                    <span className="radio-custom"></span>
                                                    <span>हिन्दी - HI</span>
                                                </label>
                                                <label className="lang-option">
                                                    <input type="radio" name="language" />
                                                    <span className="radio-custom"></span>
                                                    <span>தமிழ் - TA</span>
                                                </label>
                                                <label className="lang-option">
                                                    <input type="radio" name="language" />
                                                    <span className="radio-custom"></span>
                                                    <span>తెలుగు - TE</span>
                                                </label>
                                                <label className="lang-option">
                                                    <input type="radio" name="language" />
                                                    <span className="radio-custom"></span>
                                                    <span>ಕನ್ನಡ - KN</span>
                                                </label>
                                                <label className="lang-option">
                                                    <input type="radio" name="language" />
                                                    <span className="radio-custom"></span>
                                                    <span>മലയാളം - ML</span>
                                                </label>
                                                <label className="lang-option">
                                                    <input type="radio" name="language" />
                                                    <span className="radio-custom"></span>
                                                    <span>বাংলা - BN</span>
                                                </label>
                                                <label className="lang-option">
                                                    <input type="radio" name="language" />
                                                    <span className="radio-custom"></span>
                                                    <span>मराठी - MR</span>
                                                </label>
                                            </div>
                                            <div className="lang-divider"></div>
                                            <div className="lang-region">
                                                <div className="lang-region-info">
                                                    <img src="https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/20px-Flag_of_India.svg.png" alt="IN Flag" className="navbar__language-flag" />
                                                    <span>You are shopping on Amazon.in</span>
                                                </div>
                                                <a href="#" className="lang-region-link">Change country/region</a>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <Link to="/login" className="navbar__link">

                                <span className="navbar__text-small">Hello, sign in</span>
                                <span className="navbar__text-bold">Account & Lists <ChevronDown size={14} style={{ color: '#a7acb2', verticalAlign: 'middle' }} /></span>
                            </Link>

                            <Link to="/login" className="navbar__link">
                                <span className="navbar__text-small">Returns</span>
                                <span className="navbar__text-bold">& Orders</span>
                            </Link>

                            <Link to="/cart" className="navbar__cart">
                                <div className="navbar__cart-icon">
                                    <ShoppingCart size={28} />
                                    <span className="navbar__cart-count">0</span>
                                </div>
                                <span className="navbar__text-bold">Cart</span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="navbar__bottom">
                    <div className="container navbar__bottom-container">
                        <div className="navbar__menu" onClick={() => setIsSidebarOpen(true)}>
                            <Menu size={20} />
                            <span>All</span>
                        </div>
                        <ul className="navbar__links">
                            <li><Link to="/fresh" style={{ color: 'inherit', textDecoration: 'none' }}>Fresh</Link></li>
                            <li><Link to="/minitv" style={{ color: 'inherit', textDecoration: 'none' }}>Amazon miniTV</Link></li>
                            <li><Link to="/sell" style={{ color: 'inherit', textDecoration: 'none' }}>Sell</Link></li>
                            <li><Link to="/bestsellers" style={{ color: 'inherit', textDecoration: 'none' }}>Best Sellers</Link></li>
                            <li><Link to="/mobiles" style={{ color: 'inherit', textDecoration: 'none' }}>Mobiles</Link></li>
                            <li><Link to="/electronics" style={{ color: 'inherit', textDecoration: 'none' }}>Electronics</Link></li>
                            <li><Link to="/deals" style={{ color: 'inherit', textDecoration: 'none' }}>Today's Deals</Link></li>
                            <li><Link to="/support" style={{ color: 'inherit', textDecoration: 'none' }}>Customer Service</Link></li>
                            <li><Link to="/prime" style={{ color: 'inherit', textDecoration: 'none' }}>Prime</Link></li>
                            <li><Link to="/fashion" style={{ color: 'inherit', textDecoration: 'none' }}>Fashion</Link></li>
                            <li><Link to="/new-releases" style={{ color: 'inherit', textDecoration: 'none' }}>New Releases</Link></li>
                            <li><Link to="/amazon-pay" style={{ color: 'inherit', textDecoration: 'none' }}>Amazon Pay</Link></li>
                            <li><Link to="/home-kitchen" style={{ color: 'inherit', textDecoration: 'none' }}>Home & Kitchen</Link></li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
