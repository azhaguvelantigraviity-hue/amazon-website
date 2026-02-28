import { ArrowLeft, CheckCircle, Calendar, MoreHorizontal, MessageCircle, Repeat, Heart, Share, BarChart2 } from 'lucide-react';
import './TwitterPage.css';

const TwitterPage = () => {
    const tweets = [
        {
            id: 1,
            name: 'Amazon India',
            handle: '@amazonIN',
            time: '12h',
            content: 'Upgrade your tech game with the latest launches on Amazon! 📱💻 Check out the #AmazonGreatIndianFestival for exciting offers.',
            image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&auto=format&fit=crop',
            replies: 124,
            reposts: 45,
            likes: 892,
            views: '12K'
        },
        {
            id: 2,
            name: 'Amazon India',
            handle: '@amazonIN',
            time: '1d',
            content: 'Your favorite essentials, delivered fast. Prime members get free same-day delivery on eligible items in select cities. 📦✨ #AmazonPrime',
            image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=600&auto=format&fit=crop',
            replies: 89,
            reposts: 32,
            likes: 540,
            views: '8.5K'
        },
        {
            id: 3,
            name: 'Amazon India',
            handle: '@amazonIN',
            time: '2d',
            content: 'Dive into top-rated shows and movies tonight on @PrimeVideoIN. What are you watching? 🎬🍿',
            image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=600&auto=format&fit=crop',
            replies: 432,
            reposts: 120,
            likes: 2400,
            views: '45K'
        }
    ];

    return (
        <div className="twitter-page">
            <div className="twitter-container">

                {/* Left Sidebar */}
                <div className="twitter-sidebar-left">
                    <div className="tw-logo">
                        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                            <g><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></g>
                        </svg>
                    </div>
                    <nav className="tw-nav">
                        <a href="#" className="tw-nav-item"><span className="tw-nav-icon">⌂</span><span className="tw-nav-text">Home</span></a>
                        <a href="#" className="tw-nav-item"><span className="tw-nav-icon">#</span><span className="tw-nav-text">Explore</span></a>
                        <a href="#" className="tw-nav-item"><span className="tw-nav-icon">🔔</span><span className="tw-nav-text">Notifications</span></a>
                        <a href="#" className="tw-nav-item"><span className="tw-nav-icon">✉</span><span className="tw-nav-text">Messages</span></a>
                        <a href="#" className="tw-nav-item"><span className="tw-nav-icon">🔖</span><span className="tw-nav-text">Bookmarks</span></a>
                        <a href="#" className="tw-nav-item"><span className="tw-nav-icon">◎</span><span className="tw-nav-text">Communities</span></a>
                        <a href="#" className="tw-nav-item tw-nav-active"><span className="tw-nav-icon">👤</span><span className="tw-nav-text">Profile</span></a>
                        <a href="#" className="tw-nav-item"><span className="tw-nav-icon">⚙</span><span className="tw-nav-text">Premium</span></a>
                    </nav>
                    <button className="tw-post-btn">Post</button>
                </div>

                {/* Main Feed Column */}
                <div className="twitter-main">
                    {/* Header */}
                    <div className="tw-header sticky-top">
                        <button className="tw-back-btn"><ArrowLeft size={20} /></button>
                        <div className="tw-header-info">
                            <h2 className="tw-username">Amazon India <CheckCircle size={16} color="#1d9bf0" fill="#1d9bf0" className="verified-badge" /></h2>
                            <span className="tw-post-count">64.2K posts</span>
                        </div>
                    </div>

                    {/* Profile Area */}
                    <div className="tw-profile-area">
                        <div className="tw-banner">
                            <img src="https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=1000&auto=format&fit=crop" alt="Banner" />
                        </div>
                        <div className="tw-profile-controls">
                            <div className="tw-avatar-wrapper">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon India" className="tw-avatar" />
                            </div>
                            <div className="tw-profile-actions">
                                <button className="tw-icon-btn"><MoreHorizontal size={20} /></button>
                                <button className="tw-follow-btn">Follow</button>
                            </div>
                        </div>
                        <div className="tw-profile-details">
                            <h1 className="tw-profile-name">
                                Amazon India <CheckCircle size={18} color="#1d9bf0" fill="#1d9bf0" className="verified-badge" />
                                <span className="gold-badge"></span>
                            </h1>
                            <span className="tw-profile-handle">@amazonIN</span>

                            <div className="tw-bio">
                                <p>The official X channel for Amazon India. 📦 Customer service at <a href="#">@AmazonHelp</a>.</p>
                            </div>

                            <div className="tw-profile-meta">
                                <span className="meta-item">
                                    <Calendar size={16} /> Joined June 2013
                                </span>
                            </div>

                            <div className="tw-follower-stats">
                                <a href="#"><strong>345</strong> <span className="stat-label">Following</span></a>
                                <a href="#"><strong>3.2M</strong> <span className="stat-label">Followers</span></a>
                            </div>
                        </div>

                        {/* Profile Tabs */}
                        <div className="tw-tabs">
                            <div className="tw-tab active">
                                <span>Posts</span>
                                <div className="tab-indicator"></div>
                            </div>
                            <div className="tw-tab"><span>Replies</span></div>
                            <div className="tw-tab"><span>Media</span></div>
                            <div className="tw-tab"><span>Likes</span></div>
                        </div>
                    </div>

                    {/* Feed */}
                    <div className="tw-feed">
                        {tweets.map(tweet => (
                            <div key={tweet.id} className="tw-tweet">
                                <div className="tweet-left">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt={tweet.name} className="tweet-avatar" />
                                </div>
                                <div className="tweet-right">
                                    <div className="tweet-header">
                                        <span className="tweet-name">{tweet.name}</span>
                                        <CheckCircle size={16} color="#1d9bf0" fill="#1d9bf0" className="verified-badge" />
                                        <span className="tweet-handle">{tweet.handle}</span>
                                        <span className="tweet-dot">·</span>
                                        <span className="tweet-time">{tweet.time}</span>
                                        <button className="tweet-more-btn"><MoreHorizontal size={18} /></button>
                                    </div>
                                    <div className="tweet-content">
                                        {tweet.content}
                                    </div>
                                    {tweet.image && (
                                        <div className="tweet-media">
                                            <img src={tweet.image} alt="Tweet media" />
                                        </div>
                                    )}
                                    <div className="tweet-actions">
                                        <button className="action-btn reply"><MessageCircle size={18} /> <span>{tweet.replies}</span></button>
                                        <button className="action-btn repost"><Repeat size={18} /> <span>{tweet.reposts}</span></button>
                                        <button className="action-btn like"><Heart size={18} /> <span>{tweet.likes}</span></button>
                                        <button className="action-btn view"><BarChart2 size={18} style={{ transform: 'rotate(90deg)' }} /> <span>{tweet.views}</span></button>
                                        <div className="action-btn-group">
                                            <button className="action-btn share"><Share size={18} /></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="twitter-sidebar-right">
                    <div className="tw-search-sticky">
                        <div className="tw-search-bar">
                            <span className="search-icon">🔍</span>
                            <input type="text" placeholder="Search" />
                        </div>
                    </div>

                    <div className="tw-widget tw-who-to-follow">
                        <h3>You might like</h3>
                        <div className="follow-item">
                            <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&auto=format&fit=crop" alt="Prime Video" className="follow-avatar" />
                            <div className="follow-info">
                                <div className="follow-name">Prime Video IN <CheckCircle size={14} color="#e5a00d" fill="#e5a00d" /></div>
                                <div className="follow-handle">@PrimeVideoIN</div>
                            </div>
                            <button className="tw-follow-btn small">Follow</button>
                        </div>
                        <div className="follow-item">
                            <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100&auto=format&fit=crop" alt="AWS" className="follow-avatar" />
                            <div className="follow-info">
                                <div className="follow-name">AWS India <CheckCircle size={14} color="#e5a00d" fill="#e5a00d" /></div>
                                <div className="follow-handle">@AWSIndia</div>
                            </div>
                            <button className="tw-follow-btn small">Follow</button>
                        </div>
                        <a href="#" className="widget-more">Show more</a>
                    </div>

                    <div className="tw-widget tw-trends">
                        <h3>Trends for you</h3>
                        <div className="trend-item">
                            <div className="trend-meta">Trending in India</div>
                            <div className="trend-title">#AmazonGreatIndianFestival</div>
                            <div className="trend-stats">125K posts</div>
                        </div>
                        <div className="trend-item">
                            <div className="trend-meta">Technology · Trending</div>
                            <div className="trend-title">Smartphones</div>
                            <div className="trend-stats">54.2K posts</div>
                        </div>
                        <a href="#" className="widget-more">Show more</a>
                    </div>

                    <div className="tw-footer-links">
                        <a href="#">Terms of Service</a>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Cookie Policy</a>
                        <a href="#">Accessibility</a>
                        <a href="#">Ads info</a>
                        <a href="#">More ···</a>
                        <span>© 2026 X Corp.</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default TwitterPage;
