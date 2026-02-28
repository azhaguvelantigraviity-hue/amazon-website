import { Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
    return (
        <div className="login">
            <Link to="/" className="login__logo">
                <span className="login__logo-text">amazon</span>
                <span className="login__logo-dot">.in</span>
            </Link>

            <div className="login__container">
                <h1>Sign in or create account</h1>
                <form>
                    <h5>Enter mobile number or email</h5>
                    <input type="text" />

                    <button type="submit" className="login__signInButton">Continue</button>
                </form>

                <p className="login__disclaimer">
                    By continuing, you agree to Amazon's <a href="#">Conditions of Use</a> and <a href="#">Privacy Notice</a>.
                </p>

                <div className="login__business">
                    <p><strong>Buying for work?</strong></p>
                    <a href="#" className="login__business-link">Create a free business account</a>
                </div>
            </div>

            <div className="login__footer">
                <div className="login__footer-divider"></div>
                <div className="login__footer-links">
                    <a href="#">Conditions of Use</a>
                    <a href="#">Privacy Notice</a>
                    <a href="#">Help</a>
                </div>
                <p>© 1996-2026, Amazon.com, Inc. or its affiliates</p>
            </div>
        </div>
    );
};

export default Login;
