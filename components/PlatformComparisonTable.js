function OfferBadge({ offer }) {
  if (!offer) {
    return <span className="badge badge--muted">No active promo</span>;
  }

  return (
    <span className="badge">
      {offer.code ? `${offer.code} · ` : null}
      {offer.description || 'Special offer'}
    </span>
  );
}

function MembershipRow({ membership }) {
  if (!membership) {
    return null;
  }

  return (
    <div className="platform-row__membership">
      <span className="badge badge--outline">{membership.name}</span>
      <span>
        Save ~₹{Math.round(membership.savings)} · {membership.description}
      </span>
    </div>
  );
}

function BankOffers({ bankOffers }) {
  if (!bankOffers?.length) {
    return null;
  }

  return (
    <div className="platform-row__bank">
      {bankOffers.map((offer) => (
        <span key={`${offer.bank}-${offer.description}`} className="badge badge--ghost">
          {offer.bank}: save ₹{Math.round(offer.savings)}
        </span>
      ))}
    </div>
  );
}

export default function PlatformComparisonTable({ dish }) {
  return (
    <article className="platform-table">
      <header className="platform-table__header">
        <div>
          <h2>{dish.name}</h2>
          <p>
            {dish.restaurant} · {dish.cuisine}{' '}
            {dish.isVeg ? <span className="pill pill--veg">Veg</span> : null}
            {dish.spiceLevel ? (
              <span className="pill pill--ghost">{dish.spiceLevel}</span>
            ) : null}
          </p>
        </div>
        <div className="platform-table__meta">
          <span>⭐ {dish.rating.toFixed(1)}</span>
          <span>🔥 {dish.popularity}% love this</span>
          <span className="platform-table__highlight">{dish.summary.highlight}</span>
        </div>
      </header>
      <div className="platform-table__best">
        Best deal on <strong>{dish.bestPlatform.platform}</strong> · Effective price{' '}
        <strong>₹{dish.bestPlatform.effectivePrice.toFixed(0)}</strong>
      </div>
      <div className="platform-table__grid">
        <div className="platform-table__grid-head">Platform</div>
        <div className="platform-table__grid-head">Listing</div>
        <div className="platform-table__grid-head">Fees</div>
        <div className="platform-table__grid-head">Effective</div>
        <div className="platform-table__grid-head">Discounts</div>
        <div className="platform-table__grid-head">Delivery</div>
        {dish.platforms.map((platform) => (
          <div key={platform.platform} className="platform-row">
            <div className="platform-row__name">
              <strong>{platform.platform}</strong>
              <OfferBadge offer={platform.bestOffer} />
              <div className="platform-row__tags">
                {platform.tags.map((tag) => (
                  <span key={tag} className="pill pill--ghost">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="platform-row__listing">
              <span>₹{platform.listPrice.toFixed(0)}</span>
            </div>
            <div className="platform-row__fees">
              <span>Delivery ₹{platform.deliveryFee.toFixed(0)}</span>
              {platform.surgeFee ? (
                <span className="text-warning">Surge ₹{platform.surgeFee.toFixed(0)}</span>
              ) : (
                <span>No surge</span>
              )}
            </div>
            <div className="platform-row__effective">
              <strong>₹{platform.effectivePrice.toFixed(0)}</strong>
              <span className="text-success">
                Save ₹{Math.round(platform.offerSavings)}
              </span>
              {platform.membership ? (
                <span className="text-muted">
                  ₹{platform.effectivePriceWithMembership.toFixed(0)} with {platform.membership.name}
                </span>
              ) : null}
            </div>
            <div className="platform-row__discounts">
              <MembershipRow membership={platform.membership} />
              <BankOffers bankOffers={platform.bankOffers} />
            </div>
            <div className="platform-row__delivery">
              {platform.deliveryTimeMinutes ? (
                <span>{platform.deliveryTimeMinutes} min</span>
              ) : (
                <span>—</span>
              )}
              <span>{platform.availability}</span>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

