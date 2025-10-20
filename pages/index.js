import { useMemo, useState } from 'react';
import FilterBar from '../components/FilterBar';
import HighlightsGrid from '../components/HighlightsGrid';
import PlatformComparisonTable from '../components/PlatformComparisonTable';
import { menuData } from '../data/menuData';
import { evaluateMenu, filterEvaluations } from '../lib/pricing';

const MAX_PRICE_DEFAULT = 1000;

export default function HomePage() {
  const [filters, setFilters] = useState({
    searchQuery: '',
    vegOnly: false,
    maxPrice: MAX_PRICE_DEFAULT,
    cuisines: []
  });

  const evaluation = useMemo(() => evaluateMenu(menuData), []);

  const cuisines = useMemo(
    () => menuData.map((dish) => dish.cuisine),
    []
  );

  const filteredEvaluations = useMemo(() => {
    const normalizedFilters = {
      ...filters,
      maxPrice:
        filters.maxPrice === MAX_PRICE_DEFAULT ? undefined : filters.maxPrice
    };
    return filterEvaluations(evaluation.evaluations, normalizedFilters);
  }, [filters, evaluation.evaluations]);

  return (
    <main>
      <header className="app-header">
        <h1>
          🍽️ PriceSensei
          <span className="badge">Compare Zomato · Swiggy · EatSure · Uber Eats</span>
        </h1>
        <p className="app-header__subtitle">
          Discover the best value for every craving. We crunch platform pricing, delivery fees,
          and promo codes so you land the smartest deal in seconds.
        </p>
      </header>

      <FilterBar
        filters={filters}
        onFiltersChange={setFilters}
        cuisines={cuisines}
      />

      <HighlightsGrid highlights={evaluation.highlights} />

      {filteredEvaluations.length ? (
        filteredEvaluations.map((dish) => (
          <PlatformComparisonTable key={dish.id} dish={dish} />
        ))
      ) : (
        <section className="platform-table">
          <h2>No matching dishes yet</h2>
          <p>
            Try broadening your search or increasing the maximum price to explore more delivery
            platforms.
          </p>
        </section>
      )}
    </main>
  );
}

