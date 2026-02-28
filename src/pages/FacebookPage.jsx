import { useState } from 'react';
import { X, MoreHorizontal } from 'lucide-react';
import './FacebookPage.css';

const FacebookPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Mock login
        console.log('Login attempted:', email, password);
    };

    return (
        <div className="facebook-page">
            {/* Top Navigation Bar */}
            <div className="fb-navbar">
                <div className="fb-nav-container">
                    <div className="fb-logo">facebook</div>
                    <form className="fb-top-login" onSubmit={handleLogin}>
                        <div className="input-group">
                            <input type="text" placeholder="Email or phone" />
                        </div>
                        <div className="input-group">
                            <input type="password" placeholder="Password" />
                        </div>
                        <button type="submit" className="fb-btn-login-small">Log in</button>
                        <a href="#" className="fb-forgot-link">Forgotten account?</a>
                    </form>
                </div>
            </div>

            {/* Main Background Area */}
            <div className="fb-main-area">
                <div className="fb-bg-content">
                    {/* Simulated blurred background elements */}
                    <div className="bg-blur-text">
                        <h1 className="har-bar">Har</h1>
                        <h1 className="ban">ban</h1>
                    </div>
                </div>

                {/* Center Modal Card */}
                <div className="fb-auth-modal">
                    <button className="fb-close-btn">
                        <X size={20} color="#606770" />
                    </button>

                    <div className="fb-modal-header">
                        <div className="fb-profile-pic">
                            <div className="smile-bg"></div>
                            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon Profile" className="amazon-smile-only" />
                            <div className="fb-badge">
                                <svg viewBox="0 0 36 36" fill="url(#jsc_s_2)" height="24" width="24"><defs><linearGradient x1="50%" x2="50%" y1="97.0782153%" y2="0%" id="jsc_s_2"><stop offset="0%" stopColor="#0062E0"></stop><stop offset="100%" stopColor="#19AFFF"></stop></linearGradient></defs><path d="M15 35.8C6.5 34.3 0 26.9 0 18 0 8.1 8.1 0 18 0s18 8.1 18 18c0 8.9-6.5 16.3-15 17.8l-1-.8h-4l-1 .8z" fill="#fff"></path><path d="M25 23l.8-5H21v-3.5c0-1.4.5-2.5 2.7-2.5H26V7.4c-1.3-.2-2.7-.4-4-.4-4.1 0-7 2.5-7 7v4h-4.5v5H15v12.7c1 .2 2 .3 3 .3s2-.1 3-.3V23h4z" fill="#1877f2"></path></svg>
                            </div>
                        </div>
                        <h2>See more from Amazon India</h2>
                    </div>

                    <form className="fb-modal-form" onSubmit={handleLogin}>
                        <input
                            type="text"
                            className="fb-input"
                            placeholder="Email address or phone number"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input
                            type="password"
                            className="fb-input"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button type="submit" className="fb-btn-primary">Log in</button>

                        <a href="#" className="fb-forgot-pwd">Forgotten password?</a>

                        <div className="fb-divider">
                            <span>or</span>
                        </div>

                        <div className="fb-create-acc-container">
                            <button type="button" className="fb-btn-success">Create new account</button>
                        </div>
                    </form>
                </div>

                {/* Bottom Footer Links below modal */}
                <div className="fb-page-footer">
                    <div className="left-links">
                        <a href="#" className="active">Posts</a>
                        <a href="#">About</a>
                        <a href="#">Reels</a>
                        <a href="#">Photos</a>
                    </div>
                    <div className="right-options">
                        <button className="more-btn">
                            <MoreHorizontal size={16} color="#606770" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FacebookPage;
