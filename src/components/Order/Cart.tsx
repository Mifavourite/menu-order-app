import React, { useContext } from 'react';
import { OrderContext } from '../../contexts/OrderContext';
import { formatPrice } from '../../utils/formatPrice';
import './Cart.css';

const Cart = () => {
    const { orderItems, removeFromOrder } = useContext(OrderContext);

    const totalPrice = orderItems.reduce((total, item) => total + item.price, 0);

    return (
        <div className="cart">
            <h2>Your Cart</h2>
            {orderItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <ul>
                    {orderItems.map((item) => (
                        <li key={item.id}>
                            <span>{item.name}</span>
                            <span>{formatPrice(item.price)}</span>
                            <button onClick={() => removeFromOrder(item.id)}>Remove</button>
                        </li>
                    ))}
                </ul>
            )}
            <h3>Total: {formatPrice(totalPrice)}</h3>
        </div>
    );
};

export default Cart;