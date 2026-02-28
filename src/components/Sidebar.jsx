import { User, X, ChevronRight, Globe, Flag, HelpCircle, LogOut } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
    const menuData = [
        {
            title: "Trending",
            items: ["Bestsellers", "New Releases", "Movers and Shakers"]
        },
        {
            title: "Digital Content and Devices",
            items: ["Echo & Alexa", "Fire TV", "Kindle E-Readers & eBooks", "Audible Audiobooks", "Amazon Prime Video", "Amazon Prime Music"]
        },
        {
            title: "Programs and Features",
            items: ["Amazon Pay", "Gift Cards & Mobile Recharges", "Amazon Launchpad", "Handmade"]
        },
        {
            title: "Help & Settings",
            items: ["Your Account", "Customer Service", "Sign In"]
        }
    ];

    if (!isOpen) return null;

    return (
        <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onClose}>
            <div className={`sidebar-drawer ${isOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
                <header className="sidebar-header">
                    <User fill="white" size={28} />
                    <h3>Hello, sign in</h3>
                    <button className="sidebar-close" onClick={onClose}>
                        <X size={28} color="white" />
                    </button>
                </header>

                <div className="sidebar-content">
                    {menuData.map((section, idx) => (
                        <div key={idx} className="sidebar-section">
                            <h3>{section.title}</h3>
                            <ul>
                                {section.items.map((item, i) => (
                                    <li key={i}>
                                        {item}
                                        {idx > 0 && idx < 3 && <ChevronRight size={18} color="#555" />}
                                    </li>
                                ))}
                            </ul>
                            {idx < menuData.length - 1 && <div className="sidebar-divider"></div>}
                        </div>
                    ))}

                    <div className="sidebar-footer-links">
                        <div className="sidebar-footer-item">
                            <Globe size={18} /> English
                        </div>
                        <div className="sidebar-footer-item">
                            <Flag size={18} /> India
                        </div>
                        <div className="sidebar-footer-item">
                            Customer Service
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
