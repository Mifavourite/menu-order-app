import React from 'react';
import { useOrderContext } from '../../contexts/OrderContext';
import { MenuItemType } from '../../types';

interface MenuItemProps {
    item: MenuItemType;
}

const MenuItem = ({ item }: MenuItemProps): JSX.Element => {
    const { addToOrder } = useOrderContext();

    const handleAddToOrder = () => {
        if (typeof addToOrder === 'function') {
            const numericPrice = typeof item.price === 'string' 
                ? parseFloat(item.price) 
                : item.price;
                
            addToOrder({
                id: item.id,
                name: item.name,
                price: numericPrice,
                quantity: item.quantity
            });
        }
    };

    const priceText =
        typeof item.price === 'number' ? `$${item.price.toFixed(2)}` : String(item.price);

    return (
        <div className="menu-item">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <span aria-label={`Price ${priceText}`}>{priceText}</span>
            <button
                type="button"
                onClick={handleAddToOrder}
                aria-label={`Add ${item.name} to order`}
                disabled={typeof addToOrder !== 'function'}
            >
                Add to Order
            </button>
        </div>
    );
};

export default MenuItem;