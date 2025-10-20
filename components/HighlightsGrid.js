function HighlightCard({ title, metric, caption, platform, cta }) {
  if (!platform) {
    return null;
  }

  return (
    <div className="highlight-card">
      <div className="highlight-card__heading">
        <span>{title}</span>
      </div>
      <h3>{platform.name}</h3>
      <p className="highlight-card__restaurant">{platform.restaurant}</p>
      <div className="highlight-card__metric">
        <strong>{metric}</strong>
        <span>{caption}</span>
      </div>
      <div className="highlight-card__footer">
        <span className="highlight-card__platform">{platform.bestPlatform.platform}</span>
        <div className="highlight-card__price">
          <span>Effective price</span>
          <strong>₹{platform.bestPlatform.effectivePrice.toFixed(0)}</strong>
        </div>
      </div>
      {cta ? <p className="highlight-card__cta">{cta}</p> : null}
    </div>
  );
}

export default function HighlightsGrid({ highlights }) {
  if (!highlights) {
    return null;
  }

  const { bestValue, highestSavings, fastestDelivery } = highlights;

  return (
    <section className="highlights-grid">
      <HighlightCard
        title="Best Value"
        metric={`₹${bestValue?.bestPlatform?.effectivePrice.toFixed(0) || '—'}`}
        caption="Total landed cost"
        platform={bestValue}
        cta={
          bestValue?.bestPlatform?.bestOffer
            ? `${bestValue.bestPlatform.bestOffer.code || ''} saves ₹${Math.round(
                bestValue.bestPlatform.offerSavings
              )}`
            : null
        }
      />
      <HighlightCard
        title="Max Savings"
        metric={`₹${Math.round(highestSavings?.bestPlatform?.offerSavings || 0)}`}
        caption="Instant discount"
        platform={highestSavings}
        cta={
          highestSavings?.bestPlatform?.bestOffer
            ? `${highestSavings.bestPlatform.bestOffer.description}`
            : null
        }
      />
      <HighlightCard
        title="Fastest Delivery"
        metric={`${
          fastestDelivery?.bestPlatform?.deliveryTimeMinutes || '—'
        } min`}
        caption="Promised delivery"
        platform={fastestDelivery}
        cta={fastestDelivery?.summary?.highlight}
      />
    </section>
  );
}

