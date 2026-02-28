import { Link } from 'react-router-dom';
import './Login.css'; // Reusing some login styles

const Register = () => {
    return (
        <div className="login">
            <Link to="/" className="login__logo">
                <span className="login__logo-text">amazon</span>
                <span className="login__logo-dot">.in</span>
            </Link>

            <div className="login__container">
                <h1>Create Account</h1>
                <form>
                    <h5>Your name</h5>
                    <input type="text" placeholder="First and last name" />

                    <h5>Mobile number or email</h5>
                    <input type="text" />

                    <h5>Password</h5>
                    <input type="password" placeholder="At least 6 characters" />

                    <h5>Verify password</h5>
                    <input type="password" />

                    <button type="submit" className="login__signInButton">Continue</button>
                </form>

                <p>
                    By creating an account, you agree to Amazon's Conditions of Use and Privacy Notice.
                </p>

                <div className="login__divider">
                    <h5>Already have an account?</h5>
                </div>

                <Link to="/login" className="login__help" style={{ textAlign: 'center' }}>
                    Sign in
                </Link>
            </div>

            <div className="login__footer">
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

export default Register;
