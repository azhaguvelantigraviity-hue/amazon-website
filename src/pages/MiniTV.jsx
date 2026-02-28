import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { useRef } from 'react';
import './MiniTV.css';

const MiniTV = () => {
    const categories = [
        {
            title: "Trending on miniTV",
            shows: [
                { id: 1, title: "Half CA", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400", label: "New Season" },
                { id: 2, title: "Physics Wallah", image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400", label: "Must Watch" },
                { id: 3, title: "Rafoo Chakkar", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400", label: "Trending" },
                { id: 4, title: "Gutar Gu", image: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?w=400", label: "Popular" },
                { id: 5, title: "Hunter", image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400", label: "Action" },
            ]
        },
        {
            title: "Comedy Specials",
            shows: [
                { id: 6, title: "Case Toh Banta Hai", image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400", label: "Hilarious" },
                { id: 7, title: "Comicstaan", image: "https://images.unsplash.com/photo-1585647347384-2593bc35786b?w=400", label: "Reality" },
                { id: 8, title: "Zapata", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400", label: "Standup" },
                { id: 9, title: "Family Fun", image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400", label: "Comedy" },
                { id: 10, title: "Daily Laughs", image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=400", label: "Must Watch" },
            ]
        }
    ];

    const scrollRefs = useRef([]);

    const scroll = (index, direction) => {
        const container = scrollRefs.current[index];
        if (container) {
            const scrollAmount = direction === 'left' ? -container.offsetWidth : container.offsetWidth;
            container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <div className="minitv-page">
            <div className="minitv-hero">
                <div className="minitv-hero-content container">
                    <span className="hero-tag">Amazon miniTV Original</span>
                    <h1>Half CA</h1>
                    <p>The journey of two aspiring Chartered Accountants as they face the toughest exam in India.</p>
                    <div className="hero-actions">
                        <button className="watch-now-btn">
                            <Play size={20} fill="currentColor" />
                            Watch Now
                        </button>
                        <button className="add-watchlist-btn">+ Watchlist</button>
                    </div>
                </div>
            </div>

            <div className="container minitv-main">
                {categories.map((cat, catIdx) => (
                    <section key={catIdx} className="minitv-section">
                        <div className="section-header">
                            <h2>{cat.title}</h2>
                        </div>
                        <div className="minitv-carousel-wrapper">
                            <button className="minitv-scroll-btn left" onClick={() => scroll(catIdx, 'left')}>
                                <ChevronLeft />
                            </button>
                            <div
                                className="minitv-carousel-container"
                                ref={el => scrollRefs.current[catIdx] = el}
                            >
                                {cat.shows.map((show) => (
                                    <div key={show.id} className="minitv-card">
                                        <div className="minitv-image">
                                            <img src={show.image} alt={show.title} />
                                            <div className="card-overlay">
                                                <Play className="play-icon" />
                                            </div>
                                            {show.label && <span className="card-label">{show.label}</span>}
                                        </div>
                                        <h3 className="show-title">{show.title}</h3>
                                    </div>
                                ))}
                            </div>
                            <button className="minitv-scroll-btn right" onClick={() => scroll(catIdx, 'right')}>
                                <ChevronRight />
                            </button>
                        </div>
                    </section>
                ))}
            </div>

            <div className="minitv-footer container">
                <p>New episodes every week. Ad-supported, free for everyone.</p>
                <button className="explore-all-btn">Explore All Content</button>
            </div>
        </div>
    );
};

export default MiniTV;
