import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import './AmazonScience.css';

const AmazonScience = () => {
    return (
        <div className="science-page">
            {/* Top Navigation */}
            <div className="science-nav">
                <div className="science-nav-container">
                    <Link to="/amazon-science" className="science-logo">
                        <span className="logo-text">amazon</span> <span className="logo-bold">science</span>
                    </Link>
                    <div className="science-nav-links">
                        <Link to="#">Research areas</Link>
                        <Link to="#">Blog</Link>
                        <Link to="#">News & features</Link>
                        <Link to="#">Publications</Link>
                        <Link to="#">Conferences & events</Link>
                        <Link to="#">Academic collaborations</Link>
                        <div className="search-icon-nav">
                            <Search size={18} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <div className="science-hero">
                <img src="https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=1600&auto=format&fit=crop" alt="Zebra drinking water" className="hero-bg" />
                <div className="hero-content container">
                    <div className="hero-text-box">
                        <span className="hero-tag">NEWS AND FEATURES</span>
                        <h1>Intelligence isn't about parameter count, it's about facts.</h1>
                        <p>With RAG, generative AI models can draw on vast amounts of data beyond their training sets to provide more accurate and up-to-date responses.</p>
                        <button className="read-article-btn">Read article</button>
                    </div>
                </div>
                <div className="hero-bottom-bar">
                    <div className="container bottom-bar-content">
                        <span>Research areas</span>
                        <a href="#">Conversational AI, Natural language processing, Computer vision and Machine learning</a>
                        <a href="#" className="view-more-link">View more news and features &gt;</a>
                    </div>
                </div>
            </div>

            {/* Customer-obsessed science alert */}
            <div className="customer-obsessed-banner">
                <div className="container banner-inner">
                    <h2>Customer-obsessed science</h2>
                    <div className="banner-image">
                        <img src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=300&auto=format&fit=crop" alt="Scientist" />
                    </div>
                </div>
            </div>

            {/* Research Areas */}
            <div className="research-areas container section-padding">
                <h2 className="section-title">Research areas</h2>
                <div className="research-grid">
                    <a href="#" className="research-card">
                        <div className="icon-wrapper">
                            <img src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=50&auto=format&fit=crop" alt="Computer vision" className="area-icon" />
                        </div>
                        <h3>Computer vision</h3>
                    </a>
                    <a href="#" className="research-card">
                        <div className="icon-wrapper">
                            <img src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=50&auto=format&fit=crop" alt="Machine learning" className="area-icon" />
                        </div>
                        <h3>Machine learning</h3>
                    </a>
                    <a href="#" className="research-card">
                        <div className="icon-wrapper">
                            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=50&auto=format&fit=crop" alt="Robotics" className="area-icon" />
                        </div>
                        <h3>Robotics</h3>
                    </a>
                    <a href="#" className="research-card">
                        <div className="icon-wrapper">
                            <img src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=50&auto=format&fit=crop" alt="Search and info retrieval" className="area-icon" />
                        </div>
                        <h3>Search and information retrieval</h3>
                    </a>
                    <a href="#" className="research-card">
                        <div className="icon-wrapper">
                            <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=50&auto=format&fit=crop" alt="Security, privacy" className="area-icon" />
                        </div>
                        <h3>Security, privacy, and abuse prevention</h3>
                    </a>
                </div>
            </div>

            {/* From the blog */}
            <div className="from-the-blog section-padding dark-section">
                <div className="container">
                    <div className="blog-header">
                        <h2 className="section-title white-text">From the blog</h2>
                        <a href="#" className="view-all-link">View all blog posts &gt;</a>
                    </div>
                    <div className="blog-grid">
                        <div className="blog-main-card">
                            <h3>6 trends at AI in production 2024</h3>
                            <p>From the rise of open-source models, more robust LLM APIs, and AI moving to the edge, a look at what the Amazon Science team is tracking.</p>
                            <span className="blog-date">March 14, 2024</span>
                            <a href="#" className="read-article-link">Read article</a>
                        </div>
                        <div className="blog-side-cards">
                            <div className="blog-card-small">
                                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&auto=format&fit=crop" alt="Graph" />
                                <h4>Amazon at The Web Conf '24: 16 papers on search, advertising, and more</h4>
                                <a href="#" className="read-article-link">Read article</a>
                            </div>
                            <div className="blog-card-small">
                                <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&auto=format&fit=crop" alt="Network" />
                                <h4>Our 4 most-read papers of 2024 (so far)</h4>
                                <a href="#" className="read-article-link">Read article</a>
                            </div>
                            <div className="blog-card-small">
                                <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&auto=format&fit=crop" alt="Earth" />
                                <h4>How to build sustainable AI: 3 questions for ...</h4>
                                <a href="#" className="read-article-link">Read article</a>
                            </div>
                            <div className="blog-card-small">
                                <img src="https://images.unsplash.com/photo-1516245834210-c4c142787335?w=400&auto=format&fit=crop" alt="AI art" />
                                <h4>3 AI tools you didn't know you had</h4>
                                <a href="#" className="read-article-link">Read article</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured news */}
            <div className="featured-news section-padding container">
                <h2 className="section-title">Featured news</h2>
                <div className="news-cards-container">
                    <div className="news-card">
                        <img src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&auto=format&fit=crop" alt="Machine learning" />
                        <h4>New foundation model for time series forecasting</h4>
                        <p>Chronos is a family of pretrained time series forecasting models that use language model architectures.</p>
                        <a href="#" className="read-article-link">Read article</a>
                    </div>
                    <div className="news-card">
                        <img src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&auto=format&fit=crop" alt="AWS" />
                        <h4>AWS announces 4 offerings back AI development</h4>
                        <p>Updates to Amazon Bedrock and Amazon Q bring more capabilities to developers building and scaling Generative AI.</p>
                        <a href="#" className="read-article-link">Read article</a>
                    </div>
                </div>

                <div className="news-list">
                    <div className="news-list-item">
                        <span className="news-tag">MACHINE LEARNING</span>
                        <h4>Amazon scientists at ICLR 2024</h4>
                        <p>More than 40 papers accepted to the International Conference on Learning Representations from Amazon researchers.</p>
                        <a href="#" className="read-article-link">Read article</a>
                    </div>
                    <div className="pagination">
                        <button className="page-btn active">1</button>
                        <button className="page-btn">2</button>
                        <button className="page-btn">3</button>
                        <span>...</span>
                        <button className="page-btn">Next</button>
                    </div>
                </div>
            </div>

            {/* Publications */}
            <div className="publications-section section-padding bg-light">
                <div className="container publications-flex">
                    <div className="pub-sidebar">
                        <h2 className="section-title">Publications</h2>
                        <button className="view-all-btn">View all</button>
                    </div>
                    <div className="pub-list">
                        <div className="pub-item">
                            <h4>Fast inference and update of probabilistic density trees</h4>
                            <p className="pub-authors">Eugenio Clerico, George Deligiannidis, Arnaud Doucet</p>
                            <p className="pub-desc">We propose a novel method for fast inference and update of probabilistic density trees, combining Mondrian processes with Bayesian inference to enable efficient sequential learning.</p>
                            <a href="#" className="read-article-link">Read paper</a>
                        </div>
                        <div className="pub-item">
                            <h4>Adapting language models to new domains and genders with parameter-efficient transfer</h4>
                            <p className="pub-authors">Sarah Smith, John Doe, Jane Roe</p>
                            <p className="pub-desc">Evaluating parameter-efficient fine-tuning methods for adapting language models, showing that adapters and LoRA can achieve comparable performance to full fine-tuning with a fraction of parameters.</p>
                            <a href="#" className="read-article-link">Read paper</a>
                        </div>
                        <div className="pub-item">
                            <h4>Multimodal foundation models for e-commerce search</h4>
                            <p className="pub-authors">David Chen, Lisa Wang, Robert Johnson</p>
                            <p className="pub-desc">We introduce a multimodal foundation model trained on diverse e-commerce data that significantly improves product search relevance by jointly understanding text descriptions and product images.</p>
                            <a href="#" className="read-article-link">Read paper</a>
                        </div>
                        <div className="pub-item">
                            <h4>How AWS is approaching water positivity and why it matters for sustainability</h4>
                            <p className="pub-authors">Water Efficiency Team</p>
                            <p className="pub-desc">An overview of strategies and technologies being deployed across AWS data centers to reduce water consumption and return more water to communities than used.</p>
                            <a href="#" className="read-article-link">Read paper</a>
                        </div>
                    </div>
                </div>

                <div className="container pub-bottom-cards">
                    <div className="pub-bottom-card">
                        <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&auto=format&fit=crop" alt="Lab" />
                        <h4>Amazon Scholar program</h4>
                        <p>Academic leaders join Amazon in a flexible role to solve complex technical challenges while continuing their research.</p>
                    </div>
                    <div className="pub-bottom-card">
                        <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&auto=format&fit=crop" alt="Students" />
                        <h4>Amazon Research Awards</h4>
                        <p>Unrestricted funds and AWS Promotional Credits given to academic researchers exploring topics of importance to our customers.</p>
                    </div>
                    <div className="pub-bottom-card">
                        <img src="https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=500&auto=format&fit=crop" alt="Conference" />
                        <h4>Academic conferences</h4>
                        <p>Amazon supports the scientific community through sponsorships, participation, and presentations at top-tier academic conferences.</p>
                    </div>
                </div>
            </div>

            {/* Work with us */}
            <div className="work-with-us section-padding container">
                <div className="work-header">
                    <h2 className="section-title">Work with us</h2>
                    <a href="#" className="view-all-link">View all jobs</a>
                </div>
                <div className="work-grid">
                    <div className="work-item">
                        <h4>Applied Scientist - Generative AI</h4>
                        <span className="work-location">Seattle, WA</span>
                        <p>Join the team building next-generation foundation models for AWS customers...</p>
                    </div>
                    <div className="work-item">
                        <h4>Research Scientist - Robotics</h4>
                        <span className="work-location">Boston, MA</span>
                        <p>Develop cutting-edge algorithms for perception, manipulation, and navigation...</p>
                    </div>
                    <div className="work-item">
                        <h4>Data Scientist - Forecasting</h4>
                        <span className="work-location">New York, NY</span>
                        <p>Apply advanced statistical and machine learning methods to predict demand...</p>
                    </div>
                    <div className="work-item">
                        <h4>Machine Learning Engineer</h4>
                        <span className="work-location">Palo Alto, CA</span>
                        <p>Design and deploy scalable ML pipelines for computer vision applications...</p>
                    </div>
                </div>
            </div>

            {/* Science Footer */}
            <footer className="science-footer">
                <div className="container">
                    <div className="footer-top-links">
                        <div className="footer-col">
                            <a href="#">Blog</a>
                            <a href="#">News & features</a>
                            <a href="#">Publications</a>
                            <a href="#">Conferences & events</a>
                        </div>
                        <div className="footer-col">
                            <a href="#">Research areas</a>
                            <a href="#">Academic collaborations</a>
                            <a href="#">Jobs</a>
                            <a href="#">About Amazon Science</a>
                        </div>
                        <div className="footer-col">
                            <a href="#">Contact Us</a>
                        </div>
                        <div className="footer-logo-right">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" className="amazon-logo-footer" />
                            <span>Science</span>
                        </div>
                    </div>

                    <div className="footer-bottom-links">
                        <div className="legal">
                            <a href="#">Privacy</a>
                            <a href="#">Conditions of Use</a>
                            <a href="#">Impressum</a>
                            <span>© 1996-2026, Amazon.com, Inc. or its affiliates</span>
                        </div>
                        <div className="social">
                            <a href="#"><i className="fab fa-twitter"></i></a>
                            <a href="#"><i className="fab fa-linkedin-in"></i></a>
                            <a href="#"><i className="fab fa-facebook-f"></i></a>
                            <a href="#"><i className="fab fa-instagram"></i></a>
                            <a href="#"><i className="fab fa-youtube"></i></a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default AmazonScience;
