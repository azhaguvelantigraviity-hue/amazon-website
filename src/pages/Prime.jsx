import { Truck, Play, Music, Gamepad2, BookOpen, ChevronDown, Check, X } from 'lucide-react';
import './Prime.css';

const Prime = () => {
    const mainBenefits = [
        {
            icon: <Truck size={48} />,
            title: "Fast, free delivery",
            desc: "Enjoy Same-Day, One-Day, and Two-Day Delivery on millions of items."
        },
        {
            icon: <Play size={48} />,
            title: "Popular movies & shows",
            desc: "New releases, Award-winning Amazon Originals; watch what you love on your favorite devices."
        },
        {
            icon: <Check size={48} strokeWidth={3} />, // Simplified icon for "Exclusive deals"
            title: "Exclusive deals & savings",
            desc: "Enjoy daily deals on thousands of items and get exclusive access to Prime Member deals."
        }
    ];

    const otherBenefits = [
        { icon: <Music size={32} />, title: "Prime Music", desc: "Get the largest catalog of music & top podcasts; listen to playing artist albums or playlists on Amazon Music without ads." },
        { icon: <Gamepad2 size={32} />, title: "Prime Gaming", desc: "Get games, a Twitch channel subscription, and more gaming benefits every month." },
        { icon: <BookOpen size={32} />, title: "Prime Reading", desc: "Read as much as you want from hundreds of eligible eBooks, comics and more for free." }
    ];

    const plans = [
        { name: "Lite Deal", price: "₹499 (599)", period: "for 1 year" },
        { name: "Annual", price: "₹749", period: "for 1 year" },
        { name: "Prime", price: "₹399", period: "for 3 months" },
        { name: "Prime", price: "₹1,499", period: "for 1 year" }
    ];

    return (
        <div className="prime-page">
            <section className="prime-hero">
                <div className="container prime-hero__container">
                    <div className="prime-hero__content">
                        <div className="prime-logo">amazon prime</div>
                        <h1>One membership, many benefits</h1>
                        <div className="prime-cta-box">
                            <img src="https://m.media-amazon.com/images/G/31/prime/PD23/P_Hero_S/Prime_logo_RGB_White_2x._CB599313214_.png" alt="Prime" className="cta-logo" />
                            <p>Become a member today</p>
                            <button className="prime-btn-main">Join Prime at ₹1,499 per year</button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="prime-plans container">
                <div className="plans-table-wrapper">
                    <table className="plans-table">
                        <thead>
                            <tr>
                                <th>Benefits</th>
                                <th className="highlight">Prime Shopping Edition<br /><span>₹399 / year</span></th>
                                <th>Prime Lite<br /><span>₹799 / year</span></th>
                                <th>Prime<br /><span>₹1499 / year</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="benefit-cell"><Truck size={18} /> Unlimited Free Delivery</td>
                                <td className="check"><Check size={20} /></td>
                                <td className="check"><Check size={20} /></td>
                                <td className="check"><Check size={20} /></td>
                            </tr>
                            <tr>
                                <td className="benefit-cell"><Play size={18} /> Prime Video</td>
                                <td className="cross"><X size={20} /></td>
                                <td className="check">HD<br /><span>(1 Device)</span></td>
                                <td className="check">4K UHD<br /><span>(4 Devices)</span></td>
                            </tr>
                            <tr>
                                <td className="benefit-cell"><Music size={18} /> Prime Music</td>
                                <td className="cross"><X size={20} /></td>
                                <td className="cross"><X size={20} /></td>
                                <td className="check"><Check size={20} /></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="plans-cards">
                    {plans.map((plan, i) => (
                        <div key={i} className={`plan-card ${i === 0 ? 'active' : ''}`}>
                            <h3>{plan.name}</h3>
                            <p className="plan-price">{plan.price}</p>
                            <p className="plan-period">{plan.period}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="prime-faq container">
                <h2>Frequently Asked Questions</h2>
                {[
                    "What happens if I join a plan and later realize I want other benefits also and want to switch to another plan?",
                    "How do I buy Prime Video ad-free?",
                    "How do I cancel my plan?",
                    "How many devices can be used simultaneously on a Prime subscription?",
                    "Can I turn off/on auto-renewal during the course of my membership?"
                ].map((q, i) => (
                    <div key={i} className="faq-item">
                        <span>{q}</span>
                        <ChevronDown size={20} />
                    </div>
                ))}
            </section>

            <section className="prime-main-benefits container">
                <h2>Check out what's included with Prime:</h2>
                <div className="main-benefits-grid">
                    {mainBenefits.map((benefit, i) => (
                        <div key={i} className="main-benefit-card">
                            <div className="benefit-icon-wrapper">
                                {benefit.icon}
                            </div>
                            <h3>{benefit.title}</h3>
                            <p>{benefit.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="prime-other-benefits container">
                <h2>More Prime benefits</h2>
                <div className="other-benefits-grid">
                    {otherBenefits.map((benefit, i) => (
                        <div key={i} className="other-benefit-card">
                            <div className="other-icon">{benefit.icon}</div>
                            <h3>{benefit.title}</h3>
                            <p>{benefit.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Prime;
