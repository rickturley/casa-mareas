const PHOENIX_SHUTTLES = [
  { name: "Head Out to Rocky Point", phone: "602-971-0166", tel: "6029710166" },
  { name: "Shuttle Rocky Point", phone: "480-687-1109", tel: "4806871109" },
  {
    name: "Las Nena's Shuttle",
    phone: "520-834-1039",
    tel: "5208341039",
    note: "Advertises $50 per person and makes several stops.",
  },
] as const;

const TUCSON_SHUTTLES = [
  { name: "Tucson Sonoran Express", phone: "520-954-2556", tel: "5209542556" },
] as const;

export function ShuttleGuide() {
  return (
    <div className="shuttle-block" id="shuttles">
      <article className="private-flight-card">
        <div className="private-flight-photo">
          <img
            src="/photos/aerial-ocean-front.jpg"
            alt="Aerial view of the Sea of Cortez approaching Casa Mareas in Playa Encanto"
          />
        </div>
        <div className="private-flight-copy">
          <p className="eyebrow">Private arrival</p>
          <h3>Fly Privately into Puerto Peñasco</h3>
          <p>
            Guests can fly privately directly into Puerto Peñasco at Mar de Cortés International Airport
            (<strong>PPE</strong>), just minutes from Playa Encanto. The Casa Mareas Concierge can coordinate private
            ground transfers straight from the airport to the villa.
          </p>
        </div>
      </article>
      <p className="shuttle-price">
        Shuttle prices can vary, typically around <strong>$200 per person round trip</strong> (less when more people
        travel together).
      </p>
      <div className="shuttle-grid">
        <article className="guide-card">
          <h4>From Phoenix</h4>
          <ul className="shuttle-list">
            {PHOENIX_SHUTTLES.map((shuttle) => (
              <li key={shuttle.tel}>
                <strong>{shuttle.name}</strong>
                <a href={`tel:${shuttle.tel}`}>{shuttle.phone}</a>
                {"note" in shuttle ? <span>{shuttle.note}</span> : null}
              </li>
            ))}
          </ul>
        </article>
        <article className="guide-card">
          <h4>From Tucson</h4>
          <ul className="shuttle-list">
            {TUCSON_SHUTTLES.map((shuttle) => (
              <li key={shuttle.tel}>
                <strong>{shuttle.name}</strong>
                <a href={`tel:${shuttle.tel}`}>{shuttle.phone}</a>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}
