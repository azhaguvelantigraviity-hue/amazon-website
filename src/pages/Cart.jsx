import { Link } from 'react-router-dom';
import { products } from '../data/products';
import './Cart.css';

const Cart = () => {
    // Using a few dummy items for demonstration
    const cartItems = products.slice(0, 2).map(p => ({ ...p, quantity: 1 }));
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div className="cart-page">
            <div className="container cart-page__container">
                <div className="cart-page__left">
                    <div className="cart-page__header">
                        <h1>Shopping Cart</h1>
                        <p>Price</p>
                    </div>
                    <hr />

                    {cartItems.length > 0 ? (
                        cartItems.map((item) => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item__image">
                                    <img src={item.image} alt={item.title} />
                                </div>
                                <div className="cart-item__details">
                                    <Link to={`/product/${item.id}`} className="cart-item__title">
                                        {item.title}
                                    </Link>
                                    <p className="cart-item__stock">In Stock</p>
                                    <p className="cart-item__shipping">Eligible for FREE Shipping</p>

                                    <div className="cart-item__actions">
                                        <div className="cart-item__qty">
                                            <span>Qty: </span>
                                            <select defaultValue={item.quantity}>
                                                {[1, 2, 3, 4, 5].map(n => (
                                                    <option key={n} value={n}>{n}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <span className="cart-item__action-link">Delete</span>
                                        <span className="cart-item__action-link">Save for later</span>
                                        <span className="cart-item__action-link">See more like this</span>
                                    </div>
                                </div>
                                <div className="cart-item__price">
                                    <b>₹{item.price.toLocaleString('en-IN')}</b>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="cart-page__empty">
                            <h2>Your Amazon Cart is empty.</h2>
                            <p>Check your Saved for later items below or <Link to="/">continue shopping</Link>.</p>
                        </div>
                    )}

                    <div className="cart-page__subtotal-bottom">
                        Subtotal ({cartItems.length} items): <b>₹{subtotal.toLocaleString('en-IN')}</b>
                    </div>
                </div>

                <div className="cart-page__right">
                    <div className="cart-summary">
                        <div className="cart-summary__subtotal">
                            Subtotal ({cartItems.length} items): <b>₹{subtotal.toLocaleString('en-IN')}</b>
                        </div>
                        <div className="cart-summary__gift">
                            <input type="checkbox" /> This order contains a gift
                        </div>
                        <button className="cart-summary__btn">Proceed to Buy</button>
                    </div>

                    <div className="cart-page__recommendations">
                        <h3>Customers who bought items in your cart also bought</h3>
                        {products.slice(2, 4).map(p => (
                            <div key={p.id} className="mini-product">
                                <img src={p.image} alt={p.title} />
                                <div className="mini-product__info">
                                    <Link to={`/product/${p.id}`}>{p.title}</Link>
                                    <p>₹{p.price.toLocaleString('en-IN')}</p>
                                    <button>Add to Cart</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
