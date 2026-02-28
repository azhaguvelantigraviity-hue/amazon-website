import { MoreHorizontal, Grid, PlaySquare, UserSquare, ChevronDown, CheckCircle, X } from 'lucide-react';
import './InstagramPage.css';

const InstagramPage = () => {
    const posts = [
        { id: 1, image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&auto=format&fit=crop', isVideo: true },
        { id: 2, image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop', isVideo: true },
        { id: 3, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop', isVideo: true },
        { id: 4, image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=500&auto=format&fit=crop', isVideo: true },
        { id: 5, image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500&auto=format&fit=crop', isVideo: true },
        { id: 6, image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=500&auto=format&fit=crop', isVideo: true },
        { id: 7, image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&auto=format&fit=crop', isVideo: true },
        { id: 8, image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&auto=format&fit=crop', isVideo: true },
        { id: 9, image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop', isVideo: true },
    ];

    const relatedAccounts = [
        { id: 1, name: 'flipkartlifestyle', handle: 'Flipkart Lifestyle', avatar: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Flipkart_logo.svg' },
        { id: 2, name: 'limeroad', handle: 'Limeroad', avatar: 'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=100&auto=format&fit=crop' },
        { id: 3, name: 'samsungindia', handle: 'Samsung India', avatar: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
        { id: 4, name: 'googleindia', handle: 'Google India', avatar: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg' },
        { id: 5, name: 'ajiolife', handle: 'AJIO', avatar: 'https://images.unsplash.com/photo-1583204991206-8d5752c1e4eb?w=100&auto=format&fit=crop' },
        { id: 6, name: 'vivo', handle: 'vivo India', avatar: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Vivo_mobile_logo.png' }
    ];

    return (
        <div className="instagram-page">
            {/* Top Navbar */}
            <nav className="ig-navbar">
                <div className="ig-nav-container">
                    <div className="ig-logo">
                        <h1 style={{ fontFamily: '"Grand Hotel", cursive', fontSize: '28px', margin: 0, fontWeight: 400 }}>Instagram</h1>
                    </div>
                    <div className="ig-nav-actions">
                        <button className="ig-btn ig-btn-primary">Log In</button>
                        <button className="ig-btn ig-btn-link">Sign Up</button>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="ig-main">
                {/* Profile Header */}
                <header className="ig-profile-header">
                    <div className="ig-profile-avatar-container">
                        <div className="ig-avatar-ring">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="amazondotin" className="ig-avatar" />
                        </div>
                    </div>
                    <div className="ig-profile-info">
                        <div className="ig-profile-title">
                            <h2 className="ig-username">amazondotin</h2>
                            <CheckCircle size={18} color="#0095f6" fill="#0095f6" className="ig-verified" />
                            <button className="ig-more-btn"><MoreHorizontal size={20} /></button>
                        </div>

                        <div className="ig-profile-name">
                            <strong>Amazon India</strong>
                        </div>

                        <div className="ig-profile-stats">
                            <span><strong>6,574</strong> posts</span>
                            <span><strong>5.6M</strong> followers</span>
                            <span><strong>0</strong> following</span>
                        </div>

                        <div className="ig-profile-bio">
                            The official Instagram handle of Amazon India.<br />
                            Shop now, thank us later. 📦🛒
                        </div>
                    </div>
                </header>

                {/* Profile Tabs */}
                <div className="ig-tabs">
                    <button className="ig-tab active">
                        <Grid size={12} />
                        <span>POSTS</span>
                    </button>
                    <button className="ig-tab">
                        <PlaySquare size={12} />
                        <span>REELS</span>
                    </button>
                    <button className="ig-tab">
                        <UserSquare size={12} />
                        <span>TAGGED</span>
                    </button>
                </div>

                {/* Post Grid */}
                <div className="ig-post-grid">
                    {posts.map(post => (
                        <div key={post.id} className="ig-post-item">
                            <img src={post.image} alt={`Post ${post.id}`} className="ig-post-img" />
                            {post.isVideo && (
                                <div className="ig-video-icon">
                                    <PlaySquare size={20} color="white" fill="white" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="ig-show-more-container">
                    <button className="ig-show-more-btn">Show more posts from amazondotin</button>
                </div>

                {/* Related Accounts */}
                <div className="ig-related-section">
                    <div className="ig-related-header">
                        <h3>Related accounts</h3>
                        <a href="#">See all</a>
                    </div>

                    <div className="ig-related-scroll">
                        {relatedAccounts.map(account => (
                            <div key={account.id} className="ig-related-card">
                                <button className="ig-card-close"><X size={14} color="#8e8e8e" /></button>
                                <div className="ig-related-avatar-container">
                                    {account.id === 1 || account.id === 2 ? (
                                        <div className="ig-avatar-ring-small">
                                            <img src={account.avatar} alt={account.name} className="ig-related-avatar" />
                                        </div>
                                    ) : (
                                        <img src={account.avatar} alt={account.name} className="ig-related-avatar" style={{ border: '1px solid #dbdbdb' }} />
                                    )}
                                </div>
                                <div className="ig-related-name">
                                    {account.name} <CheckCircle size={12} color="#0095f6" fill="#0095f6" />
                                </div>
                                <div className="ig-related-handle">{account.handle}</div>
                                <button className="ig-btn ig-btn-secondary ig-btn-follow">Follow</button>
                            </div>
                        ))}
                        <div className="ig-scroll-hint">
                            <div className="ig-scroll-arrow">
                                <ChevronDown size={20} style={{ transform: 'rotate(-90deg)' }} color="#8e8e8e" />
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="ig-footer">
                <div className="ig-footer-links">
                    <a href="#">Meta</a>
                    <a href="#">About</a>
                    <a href="#">Blog</a>
                    <a href="#">Jobs</a>
                    <a href="#">Help</a>
                    <a href="#">API</a>
                    <a href="#">Privacy</a>
                    <a href="#">Terms</a>
                    <a href="#">Locations</a>
                    <a href="#">Instagram Lite</a>
                    <a href="#">Meta AI</a>
                    <a href="#">Threads</a>
                    <a href="#">Contact Uploading & Non-Users</a>
                    <a href="#">Meta Verified</a>
                </div>
                <div className="ig-footer-bottom">
                    <span className="ig-language-select">
                        English <ChevronDown size={12} />
                    </span>
                    <span className="ig-copyright">© 2026 Instagram from Meta</span>
                </div>
            </footer>
        </div>
    );
};

export default InstagramPage;
