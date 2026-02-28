import { Link } from 'react-router-dom';
import { Search, ChevronDown, ChevronRight, Menu } from 'lucide-react';
import './PressReleases.css';

const PressReleases = () => {
    // Mock data for press releases
    const releases = [
        {
            id: 1,
            title: "Amazon is investing an AI for Bharat - supports Government of India's AI Mission to boost accessibility, productivity, and digital inclusion.",
            date: "2 November 2024"
        },
        {
            id: 2,
            title: "Amazon surpasses $20 billion milestone for e-commerce exports from India; halving 2025 cumulative target with $20 billion by 2025",
            date: "31 October 2024"
        },
        {
            id: 3,
            title: "Amazon launches Fire TV Stick 4K Select in India - its most powerful 4K streaming stick at ₹5,499",
            date: "24 October 2024"
        },
        {
            id: 4,
            title: "Amazon India signs MoU with Army Welfare Placement Organisation to create career opportunities for Veterans, Military Spouses and War Widows",
            date: "17 October 2024"
        },
        {
            id: 5,
            title: "D2C and Amazon India launch a nationwide consumer awareness campaign against online frauds and scams",
            date: "14 September 2024"
        },
        {
            id: 6,
            title: "Amazon gets ready for the festive season; announces major network expansion with the launch of 3 new fulfillment centers and 3 new sort centers",
            date: "28 August 2024"
        },
        {
            id: 7,
            title: "Unlock big savings with Amazon's 'Great Republic Day Sale' 2025 starting January 13",
            date: "10 August 2024"
        },
        {
            id: 8,
            title: "Savour the perfect chunk: Grab exciting World Kebab Day deals on Amazon.in",
            date: "24 August 2024"
        },
        {
            id: 9,
            title: "Amazon 'Your Festive Memories' Picture Perfect: Amazon's World Photography Day Sale with incredible deals on Cameras",
            date: "16 August 2024"
        },
        {
            id: 10,
            title: "Amazon Business extends digital procurement for 15M+ MSMEs across India",
            date: "15 August 2024"
        },
        {
            id: 11,
            title: "Amazon India launches dedicated Ganesh Chaturthi store featuring eco-friendly products and festive essentials",
            date: "15 August 2024"
        },
        {
            id: 12,
            title: "Amazon India Unveils Theatrical Movie-Themed On-Package Advertising Campaign for Kalki",
            date: "15 August 2024"
        },
        {
            id: 13,
            title: "Celebrate the festival of Rakhi with the Raksha Bandhan Store on Amazon.in",
            date: "23 August 2024"
        },
        {
            id: 14,
            title: "Shopping at Amazon's Great Freedom Festival: Check on deals across electronics, fashion, beauty and more",
            date: "22 August 2024"
        },
        {
            id: 15,
            title: "Amazon Pay launches 'Rewards Gold Ahead of Prime': A Simplified, Transparent Cashback Program for Everyday Spends",
            date: "22 August 2024"
        },
        {
            id: 16,
            title: "Amazon India's Prime Day 2023 Becomes the Most Shopped Prime Day event, ever!",
            date: "24 August 2024"
        },
        {
            id: 17,
            title: "Amazon India announces Prime Day 2023 Deals",
            date: "24 August 2024"
        },
        {
            id: 18,
            title: "Prime Day Deals Unveiled! Last day to grab exciting deals",
            date: "23 August 2024"
        },
        {
            id: 19,
            title: "Amazon India Brings Prime Day 2023 for Customers: A Three-Day Celebration of Savings, New Launches, and Opportunities for Sellers",
            date: "23 August 2024"
        },
        {
            id: 20,
            title: "Prime Day: Business customers can unlock savings and exciting deals and great offers to go live on Amazon Business from 15th to 16th July",
            date: "23 August 2024"
        },
        {
            id: 21,
            title: "Amazon Bazaar crosses 200M Active Weekly Sellers Ahead of Prime Day",
            date: "22 August 2024"
        },
        {
            id: 22,
            title: "Amazon Play & Read enhances the digital growth in Gujarat as parents prioritize cognitive learning and skill development for kids",
            date: "21 August 2024"
        },
        {
            id: 23,
            title: "Amazon Fashion Announces 15th edition of 'Wardrobe Refresh Sale' from May 31-June 4",
            date: "20 August 2024"
        },
        {
            id: 24,
            title: "Amazon sees strong double digit growth in Jaipur across its Home, Kitchen, & Outdoors Business",
            date: "20 August 2024"
        },
        {
            id: 25,
            title: "Premiumization and tech upgrades drive Amazon India's growth across its consumer electronics categories in Nagpur",
            date: "14 August 2024"
        },
        {
            id: 26,
            title: "Amazon India reveals blockbuster deals for Great Summer Sale 2023 - starts from May 1st",
            date: "04 August 2024"
        },
        {
            id: 27,
            title: "Celebrating the joy of Reading: Amazon India deepens mission to \"Make India read More\" on World Book Day 2023",
            date: "04 August 2024"
        },
        {
            id: 28,
            title: "Amazon Fashion Rebrands Its Gen Z Online Store as 'STYLED'",
            date: "02 August 2024"
        },
        {
            id: 29,
            title: "Amazon Business reveals exciting deals for business customers as the Great Summer Sale goes live",
            date: "02 August 2024"
        },
        {
            id: 30,
            title: "Leaping forward, shopping fuels Amazon India's double digit growth for Books and Toys category in Uttar Pradesh for 3 consecutive years",
            date: "02 August 2024"
        }
    ];

    return (
        <div className="press-releases-page">
            {/* Top Navigation */}
            <div className="press-nav">
                <div className="press-nav-container">
                    <Link to="/press-releases" className="press-logo">
                        <span className="logo-bold">PRESS CENTER</span>
                    </Link>
                    <div className="press-nav-links">
                        <Link to="#" className="active">Press Releases</Link>
                        <Link to="#">Images & Videos</Link>
                        <Link to="#">Investor Relations</Link>
                        <Link to="#">Contact us</Link>
                    </div>
                </div>
            </div>

            <div className="container press-content">
                <header className="press-header">
                    <h1>Press Center</h1>
                </header>

                <div className="press-layout">
                    {/* Sidebar Filters */}
                    <aside className="press-sidebar">
                        <div className="filter-group">
                            <h4>Offices</h4>
                            <div className="location-selector">
                                <span>Global</span>
                                <ChevronDown size={16} />
                            </div>
                        </div>

                        <div className="search-box">
                            <Search size={16} className="search-icon" />
                            <input type="text" placeholder="Search..." />
                        </div>

                        <div className="filter-group">
                            <h4>Results by</h4>
                            <label className="radio-label">
                                <input type="radio" name="resultsBy" defaultChecked />
                                <span>Press releases</span>
                            </label>
                            <label className="radio-label">
                                <input type="radio" name="resultsBy" />
                                <span>In the news</span>
                            </label>
                        </div>

                        <div className="filter-group expandable active">
                            <div className="filter-group-header">
                                <h4>Category</h4>
                                <ChevronDown size={16} />
                            </div>
                            <div className="filter-options scrollable">
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>Amazon Global Selling</span>
                                </label>
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>Community</span>
                                </label>
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>Company News</span>
                                </label>
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>Devices</span>
                                </label>
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>Operations</span>
                                </label>
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>Prime video and studios</span>
                                </label>
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>Retail</span>
                                </label>
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>Small business empowerment</span>
                                </label>
                            </div>
                        </div>

                        <div className="filter-group expandable active">
                            <div className="filter-group-header">
                                <h4>Year</h4>
                                <ChevronDown size={16} />
                            </div>
                            <div className="filter-options">
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>2024</span>
                                </label>
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>2023</span>
                                </label>
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>2022</span>
                                </label>
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>2021</span>
                                </label>
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>2020</span>
                                </label>
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    <span>2019</span>
                                </label>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content Grid */}
                    <main className="press-grid-container">
                        <div className="press-grid">
                            {releases.map((release) => (
                                <div key={release.id} className="press-card">
                                    <h3>{release.title}</h3>
                                    <div className="card-footer">
                                        <span className="read-more">Read more</span>
                                        <span className="date">{release.date}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="load-more-container">
                            <button className="load-more-btn">Load more</button>
                        </div>
                    </main>
                </div>
            </div>

            {/* Archive Link */}
            <div className="press-archive-link container">
                For releases older than September 2019, <a href="#">click here</a>.
            </div>

            {/* Sub-footer specific to Press Center */}
            <div className="about-footer press-sub-footer">
                <div className="about-footer-container">
                    <div className="footer-logo">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" />
                    </div>
                    <div className="footer-links-grid">
                        <div className="link-column">
                            <Link to="#">Press Center</Link>
                            <Link to="/about-amazon">About Amazon</Link>
                            <Link to="#">Contact Amazon PR</Link>
                            <Link to="/careers">Careers</Link>
                        </div>
                        <div className="link-column">
                            <Link to="#">Investor Relations</Link>
                            <Link to="#">Images and videos</Link>
                            <Link to="#">Shop Amazon.in</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PressReleases;
