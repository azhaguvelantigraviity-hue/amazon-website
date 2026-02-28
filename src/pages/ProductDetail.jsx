import { useParams } from 'react-router-dom';
import { Star, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { products } from '../data/products';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const product = products.find((p) => p.id === parseInt(id));

    if (!product) {
        return <div className="container">Product not found</div>;
    }

    return (
        <div className="product-detail">
            <div className="container product-detail__container">
                <div className="product-detail__left">
                    <div className="product-detail__image-wrapper">
                        <img src={product.image} alt={product.title} />
                    </div>
                </div>

                <div className="product-detail__center">
                    <h1 className="product-detail__title">{product.title}</h1>
                    <a href="#" className="product-detail__brand">Visit the Brand Store</a>

                    <div className="product-detail__rating">
                        <span className="product-detail__rating-stars">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    size={18}
                                    fill={i < Math.floor(product.rating) ? "var(--amazon-orange)" : "none"}
                                    color="var(--amazon-orange)"
                                />
                            ))}
                        </span>
                        <span className="product-detail__rating-text">{product.rating} ratings | 100+ answered questions</span>
                    </div>

                    <hr />

                    <div className="product-detail__price-section">
                        <div className="product-detail__price-tag">
                            <span className="product-detail__price-symbol">₹</span>
                            <span className="product-detail__price-amount">{product.price.toLocaleString('en-IN')}</span>
                        </div>
                        <p className="product-detail__taxes">Inclusive of all taxes</p>
                        <p className="product-detail__emi"><b>EMI</b> starts at ₹{Math.floor(product.price / 12).toLocaleString('en-IN')}. No Cost EMI available</p>
                    </div>

                    <hr />

                    <div className="product-detail__offers">
                        <div className="offer-card">
                            <h4>Bank Offer</h4>
                            <p>Upto ₹2,000.00 discount on select Credit Cards</p>
                            <a href="#">1 offer</a>
                        </div>
                        <div className="offer-card">
                            <h4>Partner Offers</h4>
                            <p>Get GST invoice and save up to 28% on business purchases</p>
                            <a href="#">1 offer</a>
                        </div>
                    </div>

                    <hr />

                    <div className="product-detail__info-icons">
                        <div className="info-icon">
                            <Truck size={24} />
                            <span>Free Delivery</span>
                        </div>
                        <div className="info-icon">
                            <ShieldCheck size={24} />
                            <span>1 Year Warranty</span>
                        </div>
                        <div className="info-icon">
                            <MapPin size={24} />
                            <span>Amazon Delivered</span>
                        </div>
                    </div>

                    <hr />

                    <div className="product-detail__description">
                        <h3>About this item</h3>
                        <ul>
                            <li>High-quality materials and premium finish</li>
                            <li>Engineered for performance and durability</li>
                            <li>Sleek and modern design suitable for any environment</li>
                            <li>Easy to use and maintain</li>
                            <li>Top-rated product with excellent customer support</li>
                        </ul>
                    </div>
                </div>

                <div className="product-detail__right">
                    <div className="checkout-card">
                        <div className="product-detail__price-tag">
                            <span className="product-detail__price-symbol">₹</span>
                            <span className="product-detail__price-amount">{product.price.toLocaleString('en-IN')}</span>
                        </div>

                        <p className="checkout-card__delivery">
                            FREE delivery <b>Tomorrow</b>. Order within 10 hrs 2 mins.
                        </p>

                        <div className="checkout-card__location">
                            <MapPin size={16} />
                            <span>Deliver to User - City 400001</span>
                        </div>

                        <h3 className="checkout-card__stock">In Stock</h3>

                        <div className="checkout-card__quantity">
                            <span>Quantity: </span>
                            <select>
                                <option>1</option>
                                <option>2</option>
                                <option>3</option>
                            </select>
                        </div>

                        <button className="checkout-card__btn cart">Add to Cart</button>
                        <button className="checkout-card__btn buy">Buy Now</button>

                        <div className="checkout-card__secure">
                            <ShieldCheck size={16} />
                            <span>Secure transaction</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
