import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const scrollRefs = useRef([]);

    const slides = [
        "https://images.pexels.com/photos/135620/pexels-photo-135620.jpeg?auto=compress&cs=tinysrgb&w=1600&h=600&dpr=1", // Fashion
        "https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg?auto=compress&cs=tinysrgb&w=1600&h=600&dpr=1", // Tech
        "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600&h=600&dpr=1", // Home
        "https://images.pexels.com/photos/3373739/pexels-photo-3373739.jpeg?auto=compress&cs=tinysrgb&w=1600&h=600&dpr=1"  // Beauty
    ];

    const gridCards = [
        {
            title: "Revamp your home in style",
            type: "quad",
            items: [
                { name: "Cushion covers", img: "https://images.pexels.com/photos/1248583/pexels-photo-1248583.jpeg?auto=compress&cs=tinysrgb&w=400" },
                { name: "Figurines & Curios", img: "https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=400" },
                { name: "Home storage", img: "https://images.pexels.com/photos/6707628/pexels-photo-6707628.jpeg?auto=compress&cs=tinysrgb&w=400" },
                { name: "Lighting solutions", img: "https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=compress&cs=tinysrgb&w=400" }
            ],
            link: "Explore all"
        },
        {
            title: "Up to 70% off | Amazon Brands",
            type: "quad",
            items: [
                { name: "Home decor", img: "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=400" },
                { name: "Furniture", img: "https://images.pexels.com/photos/276566/pexels-photo-276566.jpeg?auto=compress&cs=tinysrgb&w=400" },
                { name: "Home storage", img: "https://images.pexels.com/photos/6634654/pexels-photo-6634654.jpeg?auto=compress&cs=tinysrgb&w=400" },
                { name: "Kitchen appliances", img: "https://images.pexels.com/photos/3952034/pexels-photo-3952034.jpeg?auto=compress&cs=tinysrgb&w=400" }
            ],
            link: "See more"
        },
        {
            title: "Appliances for your home | Up to 55% off",
            type: "quad",
            items: [
                { name: "Air conditioners", img: "https://images.pexels.com/photos/1109541/pexels-photo-1109541.jpeg?auto=compress&cs=tinysrgb&w=400" },
                { name: "Refrigerators", img: "https://images.pexels.com/photos/5824901/pexels-photo-5824901.jpeg?auto=compress&cs=tinysrgb&w=400" },
                { name: "Microwaves", img: "https://images.pexels.com/photos/1450114/pexels-photo-1450114.jpeg?auto=compress&cs=tinysrgb&w=400" },
                { name: "Washing machines", img: "https://images.pexels.com/photos/4546115/pexels-photo-4546115.jpeg?auto=compress&cs=tinysrgb&w=400" }
            ],
            link: "See more"
        },
        {
            title: "Sign in for your best experience",
            type: "signin",
            img: "https://images-eu.ssl-images-amazon.com/images/G/31/img19/2020/PC/Sign.jpg"
        }
    ];

    const horizontalScrolls = [
        {
            title: "Up to 60% off | Curated for your home",
            items: [
                { img: "https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?auto=compress&cs=tinysrgb&w=300" },
                { img: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=300" },
                { img: "https://images.pexels.com/photos/112811/pexels-photo-112811.jpeg?auto=compress&cs=tinysrgb&w=300" },
                { img: "https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=300" },
                { img: "https://images.pexels.com/photos/3952034/pexels-photo-3952034.jpeg?auto=compress&cs=tinysrgb&w=300" },
                { img: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=300" },
                { img: "https://images.pexels.com/photos/276566/pexels-photo-276566.jpeg?auto=compress&cs=tinysrgb&w=300" },
                { img: "https://images.pexels.com/photos/672101/pexels-photo-672101.jpeg?auto=compress&cs=tinysrgb&w=300" },
                { img: "https://images.pexels.com/photos/312029/pexels-photo-312029.jpeg?auto=compress&cs=tinysrgb&w=300" }
            ]
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    const scroll = (index, direction) => {
        const container = scrollRefs.current[index];
        if (container) {
            const scrollAmount = direction === 'left' ? -container.offsetWidth : container.offsetWidth;
            container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <div className="home">
            <div className="home__banner">
                <button className="home__banner-btn left" onClick={() => setCurrentSlide((currentSlide - 1 + slides.length) % slides.length)}>
                    <ChevronLeft size={48} />
                </button>
                <div className="home__banner-slides">
                    {slides.map((slide, index) => (
                        <img
                            key={index}
                            src={slide}
                            alt={`Banner ${index}`}
                            className={`home__banner-img ${index === currentSlide ? 'active' : ''}`}
                        />
                    ))}
                </div>
                <button className="home__banner-btn right" onClick={() => setCurrentSlide((currentSlide + 1) % slides.length)}>
                    <ChevronRight size={48} />
                </button>
            </div>

            <div className="home__content container">
                <div className="home__grid home__grid--main">
                    {gridCards.map((card, idx) => (
                        <div key={idx} className={`home__card ${card.type === 'signin' ? 'card--signin' : ''}`}>
                            <h3>{card.title}</h3>
                            {card.type === 'quad' && (
                                <div className="card__quad-grid">
                                    {card.items.map((item, i) => (
                                        <div key={i} className="quad-item">
                                            <div className="quad-item-img">
                                                <img src={item.img} alt={item.name} />
                                            </div>
                                            <span>{item.name}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {card.type === 'signin' && (
                                <div className="card__signin-content">
                                    <Link to="/login" className="amazon-primary-btn">Sign in securely</Link>
                                    {card.img && (
                                        <div className="card__signin-img">
                                            <img src={card.img} alt="Sign in experience" />
                                        </div>
                                    )}
                                </div>
                            )}
                            {card.link && <a href="#" className="card__link">{card.link}</a>}
                        </div>
                    ))}
                </div>

                {horizontalScrolls.map((section, idx) => (
                    <div key={idx} className="home__scroll-section">
                        <div className="section-header">
                            <h2>{section.title}</h2>
                            <a href="#">See all offers</a>
                        </div>
                        <div className="scroll-wrapper">
                            <button className="scroll-btn left" onClick={() => scroll(idx, 'left')}>
                                <ChevronLeft size={24} />
                            </button>
                            <div
                                className="scroll-container"
                                ref={el => scrollRefs.current[idx] = el}
                            >
                                {section.items.map((item, i) => (
                                    <div key={i} className="scroll-item">
                                        <img src={item.img} alt={`Deal ${i}`} />
                                    </div>
                                ))}
                            </div>
                            <button className="scroll-btn right" onClick={() => scroll(idx, 'right')}>
                                <ChevronRight size={24} />
                            </button>
                        </div>
                    </div>
                ))}

                <div className="home__personalized">
                    <div className="personalized-content">
                        <h3>See personalized recommendations</h3>
                        <Link to="/login" className="amazon-primary-btn">Sign in</Link>
                        <p>New customer? <Link to="/register">Start here.</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
