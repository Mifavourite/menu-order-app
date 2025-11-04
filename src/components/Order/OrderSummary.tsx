import React from 'react';
import { useOrderContext } from '../../contexts/OrderContext';
import { formatPrice } from '../../utils/formatPrice';

const OrderSummary = (): JSX.Element => {
    const { orderItems = [] } = useOrderContext();

    const totalPrice = orderItems.reduce((total, item) => {
        const price = typeof item.price === 'number' ? item.price : 0;
        const qty = typeof item.quantity === 'number' ? item.quantity : 1;
        return total + price * qty;
    }, 0);

    return (
        <div className="order-summary" role="region" aria-label="Order summary">
            <h2>Order Summary</h2>
            {orderItems.length === 0 ? (
                <p>No items in your order.</p>
            ) : (
                <ul>
                    {orderItems.map((item) => {
                        const price = typeof item.price === 'number' ? item.price : 0;
                        const qty = typeof item.quantity === 'number' ? item.quantity : 1;
                        return (
                            <li key={item.id}>
                                {item.name} - {qty} x {formatPrice(price)} = {formatPrice(price * qty)}
                            </li>
                        );
                    })}
                </ul>
            )}
            <h3>Total: {formatPrice(totalPrice)}</h3>
        </div>
    );
};

export default OrderSummary;