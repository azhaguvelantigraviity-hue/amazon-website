import React from 'react';
import { Link } from 'react-router-dom';
import './SignInRecommendation.css';

const SignInRecommendation = () => {
    return (
        <div className="signin-rec">
            <div className="signin-rec__content">
                <p>See personalized recommendations</p>
                <Link to="/login" className="signin-rec__button">Sign in</Link>
                <p className="signin-rec__new-customer">
                    New customer? <Link to="/register">Start here.</Link>
                </p>
            </div>
        </div>
    );
};

export default SignInRecommendation;
