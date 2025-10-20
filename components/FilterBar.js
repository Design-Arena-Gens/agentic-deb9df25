import { useMemo } from 'react';

const MAX_PRICE_STEP = 1000;

export default function FilterBar({ filters, onFiltersChange, cuisines }) {
  const cuisineOptions = useMemo(
    () => Array.from(new Set(cuisines)).sort(),
    [cuisines]
  );

  const handleChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const toggleCuisine = (cuisine) => {
    const current = new Set(filters.cuisines || []);
    if (current.has(cuisine)) {
      current.delete(cuisine);
    } else {
      current.add(cuisine);
    }
    handleChange('cuisines', Array.from(current));
  };

  return (
    <div className="filter-bar">
      <div className="filter-bar__search">
        <input
          value={filters.searchQuery}
          onChange={(event) => handleChange('searchQuery', event.target.value)}
          placeholder="Search dish, restaurant or platform"
        />
      </div>
      <div className="filter-bar__options">
        <label className="filter-bar__checkbox">
          <input
            type="checkbox"
            checked={filters.vegOnly}
            onChange={(event) => handleChange('vegOnly', event.target.checked)}
          />
          Veg only
        </label>
        <div className="filter-bar__range">
          <span>Max price</span>
          <strong>
            {filters.maxPrice && filters.maxPrice < MAX_PRICE_STEP
              ? `₹${filters.maxPrice}`
              : 'Any'}
          </strong>
          <input
            type="range"
            min="200"
            max={MAX_PRICE_STEP}
            step="10"
            value={filters.maxPrice ?? MAX_PRICE_STEP}
            onChange={(event) =>
              handleChange('maxPrice', Number(event.target.value))
            }
          />
        </div>
        <div className="filter-bar__cuisines">
          {cuisineOptions.map((cuisine) => (
            <button
              key={cuisine}
              type="button"
              className={
                filters.cuisines?.includes(cuisine)
                  ? 'pill pill--active'
                  : 'pill'
              }
              onClick={() => toggleCuisine(cuisine)}
            >
              {cuisine}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
