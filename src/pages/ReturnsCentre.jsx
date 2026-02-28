import React from 'react';
import { Link } from 'react-router-dom';
import './ReturnsCentre.css';

const ReturnsCentre = () => {
    return (
        <div className="returns-centre">
            <Link to="/" className="returns-centre__logo">
                <span className="returns-centre__logo-text">amazon</span>
                <span className="returns-centre__logo-dot">.in</span>
            </Link>

            <div className="returns-centre__container">
                <h1>Sign in or create account</h1>
                <form>
                    <h5>Enter mobile number or email</h5>
                    <input type="text" />
                    <button type="submit" className="returns-centre__button">Continue</button>
                </form>

                <p className="returns-centre__disclaimer">
                    By continuing, you agree to Amazon's <a href="#">Conditions of Use</a> and <a href="#">Privacy Notice</a>.
                </p>

                <div className="returns-centre__business">
                    <p><strong>Buying for work?</strong></p>
                    <a href="#" className="returns-centre__business-link">Create a free business account</a>
                </div>
            </div>

            <div className="returns-centre__footer">
                <div className="returns-centre__footer-divider"></div>
                <div className="returns-centre__footer-links">
                    <a href="#">Conditions of Use</a>
                    <a href="#">Privacy Notice</a>
                    <a href="#">Help</a>
                </div>
                <p>© 1996-2026, Amazon.com, Inc. or its affiliates</p>
            </div>
        </div>
    );
};

export default ReturnsCentre;
