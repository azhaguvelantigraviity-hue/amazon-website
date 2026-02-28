import React from 'react';
import { Search, ChevronRight, ChevronLeft } from 'lucide-react';
import './Covid19.css';

const Covid19 = () => {
    return (
        <div className="covid-page">
            <div className="covid-header">
                <div className="container">
                    <h1>Help & Customer Service</h1>
                </div>
            </div>

            <div className="container covid-layout">
                <div className="covid-sidebar">
                    <div className="sidebar-back">
                        <ChevronLeft size={14} className="icon-back" />
                        <a href="#">All Help Topics</a>
                    </div>

                    <div className="sidebar-section">
                        <h3>Shipping and Delivery</h3>
                        <ul>
                            <li><a href="#">Shipping Options</a></li>
                            <li><a href="#">Where's My Stuff?</a></li>
                            <li><a href="#">Amazon Prime</a></li>
                            <li className="active">General Shipping Information</li>
                            <li><a href="#">Shipping Rates & Times</a></li>
                        </ul>
                    </div>

                    <div className="sidebar-section quick-solutions">
                        <h3>Quick solutions</h3>
                        <div className="solution-item">
                            <div className="solution-icon">📦</div>
                            <div className="solution-text">
                                <h4>Your Orders</h4>
                                <p>Track or cancel orders</p>
                            </div>
                        </div>
                        <div className="solution-item">
                            <div className="solution-icon">🔄</div>
                            <div className="solution-text">
                                <h4>Returns & Refunds</h4>
                                <p>Exchange or return items</p>
                            </div>
                        </div>
                        <div className="solution-item">
                            <div className="solution-icon"><span className="prime-text-icon">prime</span></div>
                            <div className="solution-text">
                                <h4>Manage Prime</h4>
                                <p>Cancel or view benefits</p>
                            </div>
                        </div>
                        <div className="solution-item">
                            <div className="solution-icon">💳</div>
                            <div className="solution-text">
                                <h4>Payment Settings</h4>
                                <p>Add or edit payment methods</p>
                            </div>
                        </div>
                        <div className="solution-item">
                            <div className="solution-icon">🚚</div>
                            <div className="solution-text">
                                <h4>Carrier Info</h4>
                                <p>Shipping carrier information</p>
                            </div>
                        </div>
                        <div className="solution-item">
                            <div className="solution-icon">👤</div>
                            <div className="solution-text">
                                <h4>Account Settings</h4>
                                <p>Change email or password</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="covid-main">
                    <div className="search-section">
                        <h2>Find more solutions</h2>
                        <div className="search-box">
                            <Search size={18} className="search-icon" />
                            <input type="text" />
                        </div>
                    </div>

                    <div className="breadcrumbs">
                        <a href="#">Shipping and Delivery</a> <ChevronRight size={14} className="breadcrumb-icon" />
                    </div>

                    <h1>General Shipping Information</h1>

                    <div className="info-table">
                        <div className="info-row">
                            <div className="info-col-left">Deliveries</div>
                            <div className="info-col-right">
                                <ul>
                                    <li><a href="#">Fulfilled by Amazon</a></li>
                                    <li><a href="#">About Estimated Delivery Windows</a></li>
                                    <li><a href="#">Deliveries from Amazon Logistics</a></li>
                                    <li><a href="#">About Deliveries Shipped with Amazon</a></li>
                                    <li><a href="#">Sign for an Order</a></li>
                                    <li><a href="#">Amazon Map Tracking</a></li>
                                    <li><a href="#">About Customs Regulations for Identity Documents</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="info-row">
                            <div className="info-col-left">Amazon Packaging</div>
                            <div className="info-col-right">
                                <ul>
                                    <li><a href="#">Replace a Missing Packing Slip</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="info-row">
                            <div className="info-col-left">Shipping Restrictions</div>
                            <div className="info-col-right">
                                <ul>
                                    <li><a href="#">Shipping to Prisons</a></li>
                                    <li><a href="#">More about Shipping Restrictions</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="info-row">
                            <div className="info-col-left">Delivery Photos</div>
                            <div className="info-col-right">
                                <ul>
                                    <li><a href="#">Amazon Photo on Delivery</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="feedback-section">
                        <p>Was this information helpful?</p>
                        <div className="feedback-buttons">
                            <button className="btn-feedback">Yes</button>
                            <button className="btn-feedback">No</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Covid19;
