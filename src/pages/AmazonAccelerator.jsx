import { Smartphone, BarChart3, Users, ShieldCheck, TrendingUp, Handshake, Box, MapPin, Target, Settings, BrainCircuit, LineChart } from 'lucide-react';
import './AmazonAccelerator.css';

const AmazonAccelerator = () => {
    return (
        <div className="accelerator-page">
            {/* Hero Banner Section */}
            <section className="accel-hero">
                <div className="accel-hero-content">
                    <div className="accel-logo-area">
                        <h1>amazon <span>accelerator</span></h1>
                        <p className="accel-tagline">Empowering Indian<br />manufacturers</p>
                    </div>
                </div>
                <div className="accel-hero-image-container">
                    <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&auto=format&fit=crop" alt="Woman displaying products" className="accel-hero-img" />
                </div>
            </section>

            {/* Benefits Section */}
            <section className="accel-benefits">
                <div className="accel-section-title">
                    <h2>BENEFITS OF JOINING AMAZON ACCELERATOR</h2>
                </div>

                <div className="benefits-grid">
                    <div className="benefit-item">
                        <div className="benefit-icon">
                            <Smartphone size={32} color="#f90" />
                        </div>
                        <div className="benefit-content">
                            <h3>Onboarding support</h3>
                            <p>Expert support services tailored to your specific needs to help with onboarding and setup.</p>
                        </div>
                    </div>

                    <div className="benefit-item">
                        <div className="benefit-icon">
                            <BarChart3 size={32} color="#f90" />
                        </div>
                        <div className="benefit-content">
                            <h3>Insights</h3>
                            <p>Actionable user analytics that guide the brand partner's assortment on sizing up demand and anticipating the trending preferences.</p>
                        </div>
                    </div>

                    <div className="benefit-item">
                        <div className="benefit-icon">
                            <Users size={32} color="#f90" />
                        </div>
                        <div className="benefit-content">
                            <h3>Account management</h3>
                            <p>A dedicated turning point plan helps in the overall growth of your business acting as a catalyst to performance.</p>
                        </div>
                    </div>

                    <div className="benefit-item">
                        <div className="benefit-icon">
                            <TrendingUp size={32} color="#f90" />
                        </div>
                        <div className="benefit-content">
                            <h3>Marketing assistance</h3>
                            <p>Brands will receive a value in marketing support built around a dedicated brand store and visibility building through search and relevant placement across the entire site.</p>
                        </div>
                    </div>

                    <div className="benefit-item">
                        <div className="benefit-icon">
                            <ShieldCheck size={32} color="#f90" />
                        </div>
                        <div className="benefit-content">
                            <h3>We secure trust and focus</h3>
                            <p>You can verify for quality check on trust we place on verified brand performance.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Complementary Strengths Section */}
            <section className="accel-strengths">
                <div className="accel-section-title">
                    <h2>COMPLEMENTARY STRENGTHS</h2>
                </div>

                <div className="strengths-container">
                    <div className="strengths-col mfg-col">
                        <div className="col-header dark-header">
                            MANUFACTURER<br />STRENGTHS
                        </div>
                        <div className="strength-card dark-card">
                            <Box size={20} className="sc-icon" />
                            <span>Manufacturing process and<br />quality adherence</span>
                        </div>
                        <div className="strength-card dark-card">
                            <Target size={20} className="sc-icon" />
                            <span>High focus on quick<br />product development</span>
                        </div>
                        <div className="strength-card dark-card">
                            <Settings size={20} className="sc-icon" />
                            <span>Lean turnaround<br />metrics</span>
                        </div>
                    </div>

                    <div className="strengths-center">
                        <div className="cycle-diagram">
                            <div className="cycle-item">Selection</div>
                            <div className="cycle-icon"><Handshake size={24} color="#f90" /></div>
                            <div className="cycle-item">Speed &<br />Scale</div>
                            <div className="cycle-item">Pricing &<br />Value<br />Prop</div>
                            <div className="cycle-item">Reach</div>
                        </div>
                    </div>

                    <div className="strengths-col amz-col">
                        <div className="col-header orange-header">
                            AMAZON<br />STRENGTHS
                        </div>
                        <div className="strength-card orange-card">
                            <ShieldCheck size={20} className="sc-icon" />
                            <span>Brand Protection</span>
                        </div>
                        <div className="strength-card orange-card">
                            <TrendingUp size={20} className="sc-icon" />
                            <span>Access to large customer<br />base</span>
                        </div>
                        <div className="strength-card orange-card">
                            <MapPin size={20} className="sc-icon" />
                            <span>Marketing<br />support</span>
                        </div>
                        <div className="strength-card orange-card">
                            <BarChart3 size={20} className="sc-icon" />
                            <span>Data-driven discovery for new<br />and existing customer</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Insights Section */}
            <section className="accel-insights">
                <div className="accel-section-title">
                    <h2>CREATING THE RIGHT PRODUCT THROUGH INSIGHTS</h2>
                </div>

                <div className="insights-intro">
                    <p>As an Accelerator Seller, you get Account Manager/support to help<br />create a product portfolio that reflects customer needs in your category.</p>
                    <p className="insights-bold">The insights will help grow your business by empowering you to make more<br />informed decisions about the customer needs in your category and<br />in your product portfolio</p>
                </div>

                <div className="insights-features">
                    <div className="feature-box light-box">
                        <div className="fb-icon-wrap"><BrainCircuit size={24} color="#f90" /></div>
                        <span>Machine learning used for<br />driving aggregated insights</span>
                    </div>
                    <div className="feature-box light-box">
                        <div className="fb-icon-wrap"><LineChart size={24} color="#f90" /></div>
                        <span>Account manager to guide<br />you through your journey</span>
                    </div>
                </div>

                <div className="insights-points">
                    <div className="insight-point dark-box">
                        <Settings size={20} className="ip-icon" />
                        <span>Know the product features most important to the<br />customer in the category</span>
                    </div>
                    <div className="insight-point dark-box">
                        <Box size={20} className="ip-icon" />
                        <span>Build products that address customer's un-met needs</span>
                    </div>
                    <div className="insight-point dark-box">
                        <TrendingUp size={20} className="ip-icon" />
                        <span>Know opportunity areas in existing or related<br />categories for customers</span>
                    </div>
                </div>
            </section>

            {/* Programme Policies Section */}
            <section className="accel-policies">
                <div className="accel-section-title">
                    <h2>Programme Policies</h2>
                </div>

                <p className="policy-intro">
                    The following policies apply to Accelerator participants. Violation<br />
                    of these policies will result in the brand being exited from the programme.
                </p>

                <div className="policy-block">
                    <h3>Programme fees</h3>
                    <table className="policy-table">
                        <thead>
                            <tr>
                                <th>Can customers change the fee<br />status of an order</th>
                                <th>Fee charged/<br />base of fee model</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Level 1 install/repairs</td>
                                <td>7%</td>
                            </tr>
                            <tr>
                                <td>Sales &gt; 100k per annum</td>
                                <td>7%</td>
                            </tr>
                            <tr>
                                <td>Sales &lt; 100k per annum</td>
                                <td>12%</td>
                            </tr>
                            <tr>
                                <td>Non-fulfillment penalty<br />(cancellation, return)<br />on billed Delivery</td>
                                <td>Cancel/fail reason types<br />Sellers on-billed Delivery</td>
                            </tr>
                            <tr>
                                <td>SLA missed/delay<br />on approved extending<br />and MFN out billed Delivery</td>
                                <td>Late fulfillment 5%</td>
                            </tr>
                        </tbody>
                    </table>
                    <p className="table-note">*A month is the seller's un-shipped combined volume for a defined period,<br />minus the returns, cancellations, and customer refunds.</p>
                    <p className="table-note">No refunds will be issued for the services once provided.</p>
                    <p className="table-note">Fees exclude applicable tax.</p>
                    <p className="table-note italic-note">Fee structure is subject to change.</p>
                </div>

                <div className="policy-block">
                    <h3>Trademark</h3>
                    <p>Sellers should apply for trademark and register with Brand Registry<br />in the site(s) in which they sell.</p>
                </div>

                <div className="policy-block">
                    <h3>Fulfillment channel</h3>
                    <p>Accelerator deals on highly successful delivery experience for Amazon<br />customers. Sellers must adopt FBA fulfillment for 100% of their<br />buyable ASINs.</p>
                </div>

                <div className="policy-block">
                    <h3>Brand name and detail page content</h3>
                    <p>Sellers should select brand names that do not infringe the rights of<br />third-parties nor could brand names that may create the impression<br />that the brand(s) is associated with Amazon in any way. This includes<br />brands that directly or indirectly refer to Amazon, brands owned by<br />Amazon or its affiliates, or specific Amazon employees.</p>
                    <p>Brands may not include words, such as Prime, Day 1, Day One, Flow,<br />Echo, Kindle, Fire™️, Wholefoods, 365, Core and Ring. Brand names that<br />incorporate profanity or culturally insensitive terminology or references<br />are prohibited.</p>
                </div>

                <div className="policy-block mb-30">
                    <h3>Social Responsibility</h3>
                    <p>We require the sellers to disclose all facilities used in the production of<br />brands participating in the Accelerator programme. Amazon audits<br />these facilities on a strict, continuous basis. Successful inspection in<br />order to qualify for the programme and to premium marketing placement.</p>
                </div>
            </section>

            {/* Light blue abstract background shapes */}
            <div className="accel-bg-shape shape-1"></div>
            <div className="accel-bg-shape shape-2"></div>
            <div className="accel-bg-shape shape-3"></div>
            <div className="accel-bg-shape shape-4"></div>
            <div className="accel-bg-shape shape-5"></div>
            <div className="accel-bg-shape shape-6"></div>

        </div>
    );
};

export default AmazonAccelerator;
