import React, { useContext } from 'react';
import { OrderContext } from '../../contexts/OrderContext';
import { formatPrice } from '../../utils/formatPrice';

const OrderSummary: React.FC = () => {
    const { orderItems } = useContext(OrderContext);

    const totalPrice = orderItems.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <div className="order-summary">
            <h2>Order Summary</h2>
            <ul>
                {orderItems.map((item) => (
                    <li key={item.id}>
                        {item.name} - {item.quantity} x {formatPrice(item.price)} = {formatPrice(item.price * item.quantity)}
                    </li>
                ))}
            </ul>
            <h3>Total: {formatPrice(totalPrice)}</h3>
        </div>
    );
};

export default OrderSummary;