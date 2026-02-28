import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`} className="product-card__image-container">
                <img src={product.image} alt={product.title} className="product-card__image" />
            </Link>
            <div className="product-card__info">
                <Link to={`/product/${product.id}`} className="product-card__title">
                    {product.title}
                </Link>
                <div className="product-card__rating">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            size={16}
                            fill={i < Math.floor(product.rating) ? "var(--amazon-orange)" : "none"}
                            color="var(--amazon-orange)"
                        />
                    ))}
                    <span className="product-card__rating-count">{product.rating}</span>
                </div>
                <div className="product-card__price">
                    <span className="product-card__price-symbol">₹</span>
                    <span className="product-card__price-amount">{product.price.toLocaleString('en-IN')}</span>
                </div>
                <div className="product-card__delivery">
                    FREE delivery <span className="navbar__text-bold">Tomorrow</span>
                </div>
                <button className="product-card__button">Add to Cart</button>
            </div>
        </div>
    );
};

export default ProductCard;
