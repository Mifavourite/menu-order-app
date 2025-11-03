import React, { useContext } from 'react';
import { OrderContext } from '../../contexts/OrderContext';
import MenuItem from './MenuItem';
import menuData from '../../data/menu';

const MenuList: React.FC = () => {
    const { addToOrder } = useContext(OrderContext);

    return (
        <div className="menu-list">
            {menuData.map(item => (
                <MenuItem key={item.id} item={item} onAddToOrder={addToOrder} />
            ))}
        </div>
    );
};

export default MenuList;