import React, { useContext } from 'react';
import { useOrderContext } from '../../contexts/OrderContext';
import { formatPrice } from '../../utils/formatPrice';
import './Cart.css';

const Cart = (): JSX.Element => {
    const { orderItems = [], removeFromOrder } = useOrderContext();

    const totalPrice = orderItems.reduce(
        (total, item) => total + (typeof item.price === 'number' ? item.price : 0),
        0
    );

    return (
        <div className="cart" role="region" aria-label="Shopping cart">
            <h2>Your Cart</h2>
            {orderItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <ul className="items" aria-live="polite">
                    {orderItems.map((item) => (
                        <li key={item.id} className="item">
                            <div className="meta">
                                <span className="name">{item.name}</span>
                                <span className="price">{formatPrice(item.price)}</span>
                            </div>
                            <button
                                type="button"
                                onClick={() => typeof removeFromOrder === 'function' && removeFromOrder(item.id)}
                                aria-label={`Remove ${item.name} from cart`}
                            >
                                Remove
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            <div className="total">
                <span>Total:</span>
                <strong>{formatPrice(totalPrice)}</strong>
            </div>
        </div>
    );
};

export default Cart;