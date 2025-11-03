import React from 'react';
import { useOrderContext } from '../../contexts/OrderContext';
import { MenuItemType } from '../../types';

interface MenuItemProps {
    item: MenuItemType;
}

const MenuItem: React.FC<MenuItemProps> = ({ item }) => {
    const { addToOrder } = useOrderContext();

    const handleAddToOrder = () => {
        addToOrder(item);
    };

    return (
        <div className="menu-item">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <span>{item.price}</span>
            <button onClick={handleAddToOrder}>Add to Order</button>
        </div>
    );
};

export default MenuItem;