import React from 'react';
import MenuItem from './MenuItem';
import menuData from '../../data/menu';

const MenuList = (): JSX.Element => {
    return (
        <div className="menu-list">
            {menuData.map(item => (
                <MenuItem key={item.id} item={item} />
            ))}
        </div>
    );
};

export default MenuList;