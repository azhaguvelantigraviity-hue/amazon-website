import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div className="footer__back-to-top" onClick={scrollToTop}>
                Back to top
            </div>

            <div className="footer__links">
                <div className="container footer__container">
                    <div className="footer__column">
                        <h3>Get to Know Us</h3>
                        <ul>
                            <li><Link to="/about-amazon" style={{ color: 'inherit', textDecoration: 'none' }}>About Amazon</Link></li>
                            <li><Link to="/careers" style={{ color: 'inherit', textDecoration: 'none' }}>Careers</Link></li>
                            <li><Link to="/press-releases" style={{ color: 'inherit', textDecoration: 'none' }}>Press Releases</Link></li>
                            <li><Link to="/amazon-science" style={{ color: 'inherit', textDecoration: 'none' }}>Amazon Science</Link></li>
                        </ul>
                    </div>
                    <div className="footer__column">
                        <h3>Connect with Us</h3>
                        <ul>
                            <li><Link to="/facebook" style={{ color: 'inherit', textDecoration: 'none' }}>Facebook</Link></li>
                            <li><Link to="/twitter" style={{ color: 'inherit', textDecoration: 'none' }}>Twitter</Link></li>
                            <li><Link to="/instagram" style={{ color: 'inherit', textDecoration: 'none' }}>Instagram</Link></li>
                        </ul>
                    </div>
                    <div className="footer__column">
                        <h3>Make Money with Us</h3>
                        <ul>
                            <li><Link to="/sell-on-amazon" style={{ color: 'inherit', textDecoration: 'none' }}>Sell on Amazon</Link></li>
                            <li><Link to="/amazon-accelerator" style={{ color: 'inherit', textDecoration: 'none' }}>Sell under Amazon Accelerator</Link></li>
                            <li><Link to="/protect-brand" style={{ color: 'inherit', textDecoration: 'none' }}>Protect and Build Your Brand</Link></li>
                            <li><Link to="/global-selling" style={{ color: 'inherit', textDecoration: 'none' }}>Amazon Global Selling</Link></li>
                            <li><Link to="/affiliate" style={{ color: 'inherit', textDecoration: 'none' }}>Become an Affiliate</Link></li>
                            <li><Link to="/fba" style={{ color: 'inherit', textDecoration: 'none' }}>Fulfilment by Amazon</Link></li>
                        </ul>
                    </div>
                    <div className="footer__column">
                        <h3>Let Us Help You</h3>
                        <ul>
                            <li><Link to="/covid-19" style={{ color: 'inherit', textDecoration: 'none' }}>COVID-19 and Amazon</Link></li>
                            <li><Link to="/your-account" style={{ color: 'inherit', textDecoration: 'none' }}>Your Account</Link></li>
                            <li><Link to="/returns-centre" style={{ color: 'inherit', textDecoration: 'none' }}>Returns Centre</Link></li>
                            <li><Link to="/purchase-protection" style={{ color: 'inherit', textDecoration: 'none' }}>100% Purchase Protection</Link></li>
                            <li><Link to="/app-download" style={{ color: 'inherit', textDecoration: 'none' }}>Amazon App Download</Link></li>
                            <li><Link to="/help" style={{ color: 'inherit', textDecoration: 'none' }}>Help</Link></li>

                        </ul>
                    </div>
                </div>
            </div>

            <div className="footer__bottom">
                <div className="container">
                    <div className="footer__logo">amazon</div>
                    <p className="footer__copy">
                        © 1996-2026, Amazon.com, Inc. or its affiliates
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
