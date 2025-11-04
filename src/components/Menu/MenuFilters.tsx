import React from 'react';

const MenuFilters = (): JSX.Element => {
    return (
        <div className="menu-filters" role="group" aria-label="Menu filters">
            <h2>Filter Menu</h2>
            <div>
                <label htmlFor="filter-vegetarian">
                    <input id="filter-vegetarian" type="checkbox" name="vegetarian" />
                    Vegetarian
                </label>
                <label htmlFor="filter-vegan">
                    <input id="filter-vegan" type="checkbox" name="vegan" />
                    Vegan
                </label>
                <label htmlFor="filter-glutenfree">
                    <input id="filter-glutenfree" type="checkbox" name="glutenFree" />
                    Gluten-Free
                </label>
            </div>
        </div>
    );
};

export default MenuFilters;