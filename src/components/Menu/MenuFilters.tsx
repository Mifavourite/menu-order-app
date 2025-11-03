import React from 'react';

const MenuFilters: React.FC = () => {
    return (
        <div className="menu-filters">
            <h2>Filter Menu</h2>
            <div>
                <label>
                    <input type="checkbox" />
                    Vegetarian
                </label>
                <label>
                    <input type="checkbox" />
                    Vegan
                </label>
                <label>
                    <input type="checkbox" />
                    Gluten-Free
                </label>
            </div>
        </div>
    );
};

export default MenuFilters;