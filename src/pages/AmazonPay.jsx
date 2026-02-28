import { Plane, Bus, Train, Smartphone, PlaySquare, Zap, CreditCard, Droplets, Home, Wifi, Radio, School, Car, Bike, Gift, Wallet, Award, Heart, HelpCircle, MessageSquare, AlertCircle } from 'lucide-react';
import './AmazonPay.css';

const AmazonPay = () => {
    const sections = [
        {
            title: "Travel",
            links: [
                { icon: <Plane size={24} />, label: "Flights" },
                { icon: <Bus size={24} />, label: "Bus Tickets" },
                { icon: <Train size={24} />, label: "Trains" }
            ]
        },
        {
            title: "Recharges",
            links: [
                { icon: <Smartphone size={24} />, label: "Mobile Recharge" },
                { icon: <PlaySquare size={24} />, label: "App Store Code" },
                { icon: <Zap size={24} />, label: "DTH Recharge" },
                { icon: <PlaySquare size={24} />, label: "Google Play Recharge" }
            ]
        },
        {
            title: "Bill Payments",
            links: [
                { icon: <Zap size={24} />, label: "Electricity" },
                { icon: <Smartphone size={24} />, label: "Mobile Prepaid" },
                { icon: <CreditCard size={24} />, label: "Credit Card Bill" },
                { icon: <Zap size={24} />, label: "Loan Repayment" },
                { icon: <Droplets size={24} />, label: "LPG" },
                { icon: <ShieldCheck size={24} />, label: "Insurance Premium" },
                { icon: <Zap size={24} />, label: "Piped Gas" },
                { icon: <Droplets size={24} />, label: "Water Bill" },
                { icon: <Home size={24} />, label: "Landline" },
                { icon: <Wifi size={24} />, label: "Broadband" },
                { icon: <Home size={24} />, label: "Municipal Tax" },
                { icon: <Radio size={24} />, label: "Cable TV" },
                { icon: <School size={24} />, label: "Education Fees" }
            ]
        },
        {
            title: "Daily Transit",
            links: [
                { icon: <Zap size={24} />, label: "Amazon Pay ICICI FASTag" },
                { icon: <Zap size={24} />, label: "Metro Recharge" },
                { icon: <Zap size={24} />, label: "Metro Recharge" }
            ]
        },
        {
            title: "Insurance",
            links: [
                { icon: <Car size={24} />, label: "Car Insurance" },
                { icon: <Bike size={24} />, label: "Bike Insurance" }
            ]
        },
        {
            title: "Gift Cards and Vouchers",
            links: [
                { icon: <Gift size={24} />, label: "Add Gift Card" },
                { icon: <Gift size={24} />, label: "Gift Cards" },
                { icon: <Gift size={24} />, label: "Amazon Vouchers" },
                { icon: <Award size={24} />, label: "Brand Vouchers" },
                { icon: <Gift size={24} />, label: "Birthday Giftcards" },
                { icon: <Heart size={24} />, label: "Wedding Giftcards" },
                { icon: <Gift size={24} />, label: "Corporate Gifting" }
            ]
        },
        {
            title: "Manage",
            links: [
                { icon: <Wallet size={24} />, label: "Your Transactions" },
                { icon: <Award size={24} />, label: "Your Rewards" },
                { icon: <Heart size={24} />, label: "COVID-19 Donation" },
                { icon: <Zap size={24} />, label: "EMI" },
                { icon: <CreditCard size={24} />, label: "Your Saved Cards" },
                { icon: <HelpCircle size={24} />, label: "Help and FAQs" },
                { icon: <AlertCircle size={24} />, label: "Lodge a complaint" },
                { icon: <MessageSquare size={24} />, label: "Complaint History" }
            ]
        }
    ];

    const banners = [
        {
            title: "Pay anyone, anywhere",
            image: "https://images.pexels.com/photos/5098056/pexels-photo-5098056.jpeg?auto=compress&cs=tinysrgb&w=300"
        },
        {
            title: "Pay bills or recharge",
            image: "https://images.pexels.com/photos/4386339/pexels-photo-4386339.jpeg?auto=compress&cs=tinysrgb&w=300"
        },
        {
            title: "Order food, medicines & more",
            image: "https://images.pexels.com/photos/4393668/pexels-photo-4393668.jpeg?auto=compress&cs=tinysrgb&w=300"
        },
        {
            title: "Book train tickets",
            subtitle: "Zero payment gateway charges",
            image: "https://images.pexels.com/photos/2790396/pexels-photo-2790396.jpeg?auto=compress&cs=tinysrgb&w=300"
        },
        {
            title: "Buy vehicle insurance",
            subtitle: "It is as easy as a recharge",
            image: "https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=300"
        }
    ];

    return (
        <div className="amazon-pay-page">
            <div className="container ap-layout">
                <aside className="ap-sidebar">
                    <div className="ap-balance-card">
                        <div className="ap-balance-header">
                            <span>Amazon Pay Balance</span>
                            <span className="balance-amount">₹0.00</span>
                        </div>
                        <ul className="ap-balance-actions">
                            <li><a href="#">+ Add Money</a></li>
                            <li><a href="#">Add Gift Card</a></li>
                            <li><a href="#">Account Settings</a></li>
                        </ul>
                    </div>
                </aside>

                <main className="ap-main">
                    {sections.map((section, i) => (
                        <div key={i} className="ap-section">
                            <h2 className="ap-section-title">{section.title}</h2>
                            <div className="ap-grid">
                                {section.links.map((link, idx) => (
                                    <div key={idx} className="ap-link-item">
                                        <div className="ap-icon-box">{link.icon}</div>
                                        <span className="ap-link-label">{link.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className="ap-banners">
                        {banners.map((banner, i) => (
                            <div key={i} className="ap-banner-card">
                                <div className="ap-banner-content">
                                    <h3>{banner.title}</h3>
                                    {banner.subtitle && <p>{banner.subtitle}</p>}
                                </div>
                                <div className="ap-banner-image">
                                    <img src={banner.image} alt={banner.title} />
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};

// Simple icon shim for ShieldCheck if not imported correctly
const ShieldCheck = ({ size }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="m9 12 2 2 4-4" /></svg>
);

export default AmazonPay;
