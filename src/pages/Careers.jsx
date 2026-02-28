import { Link } from 'react-router-dom';
import './Careers.css';

const Careers = () => {
    return (
        <div className="careers-page">
            {/* Top Navigation */}
            <div className="careers-nav">
                <div className="careers-nav-container">
                    <Link to="/careers" className="careers-logo">
                        <span className="logo-text">amazon</span><span className="logo-bold">jobs</span>
                    </Link>
                    <div className="careers-nav-links">
                        <span className="my-career">My career <i className="fas fa-chevron-down"></i></span>
                    </div>
                </div>
            </div>

            {/* Alert Banner */}
            <div className="careers-alert">
                <div className="container">
                    Amazon never asks for fees or deposits in any form during recruitment process. Please click <a href="#">here</a> to learn more and safeguard yourself from potential frauds.
                </div>
            </div>

            {/* Search Section */}
            <div className="careers-search-section">
                <div className="container view-roles-search">
                    <div className="search-inputs">
                        <div className="input-group">
                            <input type="text" placeholder="Search for jobs by title or keyword" />
                        </div>
                        <div className="input-group location-group">
                            <i className="fas fa-map-marker-alt"></i>
                            <input type="text" placeholder="Location" />
                        </div>
                        <button className="search-btn"><i className="fas fa-search"></i></button>
                    </div>

                    <div className="aws-banner">
                        <div className="aws-banner-content">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" alt="AWS" className="aws-logo" />
                            <div className="aws-text">
                                <h2>The world runs on data centers.<br />So does AWS.</h2>
                                <p>Explore careers in our AWS data centers</p>
                            </div>
                            <button className="view-open-roles">View open roles</button>
                        </div>
                        <div className="aws-banner-image">
                            <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop" alt="AWS Data Center" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Opportunities Section */}
            <div className="opportunities-section container">
                <div className="opportunity-card">
                    <h3>Student opportunities</h3>
                    <p>At Amazon, what we're building today defines tomorrow. Explore internships, apprenticeships, and full-time roles where you can think big, learn from others, and make an impact.</p>
                    <button className="outline-btn">Find your role</button>
                </div>
                <div className="opportunity-card">
                    <h3>Hourly jobs</h3>
                    <p>From the warehouse floor to customer doorsteps, every role has an impact. Search open jobs and discover how you can help shape the future of everyday life.</p>
                    <button className="outline-btn">Find your role</button>
                </div>
                <div className="opportunity-card">
                    <h3>AI careers</h3>
                    <p>From personalized shopping to intelligent robotics, our AI teams shape how customers live and work every day. Explore open roles and see how you can shape what's next.</p>
                    <button className="outline-btn">Find your role</button>
                </div>
            </div>

            {/* Innovate with us Section */}
            <div className="innovate-section container">
                <h2>Innovate with <span className="highlight">us</span></h2>
                <div className="innovate-grid">
                    <div className="innovate-card">
                        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop" alt="Teams" />
                        <div className="innovate-content">
                            <h3>Teams</h3>
                            <p>Get to know Amazon teams and how we're impacting the future.</p>
                            <a href="#" className="discover-link">Discover teams</a>
                        </div>
                    </div>
                    <div className="innovate-card">
                        <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&auto=format&fit=crop" alt="Job Categories" />
                        <div className="innovate-content">
                            <h3>Job categories</h3>
                            <p>Find the right role to shape your future at Amazon.</p>
                            <a href="#" className="discover-link">Browse categories</a>
                        </div>
                    </div>
                    <div className="innovate-card">
                        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&auto=format&fit=crop" alt="Locations" />
                        <div className="innovate-content">
                            <h3>Locations</h3>
                            <p>See where Amazonians worldwide are making every day better.</p>
                            <a href="#" className="discover-link">Explore locations</a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Profile Section */}
            <div className="profile-section">
                <div className="container profile-container">
                    <div className="profile-image">
                        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop" alt="Xiaole" />
                    </div>
                    <div className="profile-content">
                        <h2>Xiaole has grown from intern to expert</h2>
                        <p className="profile-role"><strong>Engineer | Amazon Web Services | Beijing, China</strong></p>
                        <p className="profile-quote">"I started my career as an intern at AWS, and I've advanced my technical skills and knowledge here. What I enjoy most is technical analysis, collaborating with senior engineers across teams, and using my knowledge to solve problems while learning new skills. We have an inclusive and supportive environment. Everyone's unique background and expertise is respected and valued. Whether you're an experienced engineer or a recent college graduate, you'll feel safe expressing my ideas."</p>
                        <button className="outline-btn">Read more</button>
                    </div>
                </div>
            </div>

            {/* Impact Section */}
            <div className="impact-section">
                <div className="container">
                    <h2>Impact the future, today</h2>
                    <p>Every Amazonian, from warehouse floor to corporate HQ, shares a drive to impact the future, today. Our unmatched scale offers every employee endless opportunities to reimagine how customers shop, stream, eat, connect and live. United by our peculiar culture of curiosity, bold ownership and fearless initiative, we channel our customer obsession into making everyday impact—big and small.</p>
                    <button className="outline-btn-white">Learn about working at Amazon</button>
                </div>
            </div>

            {/* Careers Footer */}
            <footer className="careers-footer">
                <div className="container">
                    <div className="footer-top">
                        <div className="social-links">
                            <span>JOIN US ON</span>
                            <a href="#" className="social-icon facebook"><i className="fab fa-facebook-f"></i></a>
                            <a href="#" className="social-icon linkedin"><i className="fab fa-linkedin-in"></i></a>
                            <a href="#" className="social-icon instagram"><i className="fab fa-instagram"></i></a>
                            <a href="#" className="social-icon twitter"><i className="fab fa-twitter"></i></a>
                        </div>
                        <div className="app-links">
                            <span>DOWNLOAD OUR APP</span>
                            <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" className="store-badge" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="store-badge" />
                        </div>
                    </div>

                    <div className="footer-links">
                        <div className="footer-col">
                            <h4>Find Careers</h4>
                            <a href="#">Job Categories</a>
                            <a href="#">Teams</a>
                            <a href="#">Locations</a>
                            <a href="#">Military careers</a>
                            <a href="#">Hourly</a>
                        </div>
                        <div className="footer-col">
                            <h4>Working At Amazon</h4>
                            <a href="#">Culture</a>
                            <a href="#">Benefits</a>
                            <a href="#">Amazon Newsletter</a>
                            <a href="#">Inclusive experiences</a>
                            <a href="#">Leadership Principles</a>
                        </div>
                        <div className="footer-col">
                            <h4>Help</h4>
                            <a href="#">FAQ</a>
                            <a href="#">How We Hire</a>
                            <a href="#">Application status</a>
                            <a href="#">Accommodations</a>
                            <a href="#">Legal disclosures and notices</a>
                        </div>
                        <div className="footer-col lang-col">
                            <button className="lang-btn"><i className="fas fa-globe"></i> English <i className="fas fa-chevron-down"></i></button>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p className="eeo">Amazon is an equal opportunity employer and does not discriminate on the basis of protected veteran status, disability, or other legally protected status.</p>
                        <div className="footer-legal">
                            <a href="#">Privacy and Data</a>
                            <a href="#">Impressum</a>
                        </div>
                        <p className="copyright">© 1996-2026, Amazon.com, Inc. or its affiliates</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Careers;
