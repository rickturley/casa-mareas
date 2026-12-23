const ADDONS = [
  {
    title: "Sunset Cruises",
    copy: "Evening sails of 1.5 to 2 hours along the Sea of Cortez, with an open bar, music, dolphin spotting, and the Baja sun dropping into the water.",
  },
  {
    title: "Deep Sea Fishing Charters",
    copy: "Private or group sportfishing for grouper, red snapper, corvina, sierra mackerel, dorado, and marlin. Gear, permits, and catch cleaning can be arranged.",
  },
  {
    title: "In-Villa Massages & Wellness",
    copy: "Private oceanfront or patio massages and wellness sessions, arranged at Casa Mareas so the day never has to leave the estate.",
  },
  {
    title: "Bird Island (Isla San Jorge) Excursions",
    copy: "Full-day boat trips to snorkel and kayak alongside sea lions, dolphins, and seabirds in a protected marine sanctuary.",
  },
  {
    title: "Whale Watching (Jan–Mar)",
    copy: "Seasonal guided Sea of Cortez tours to witness migrating gray and fin whales up close during the winter months.",
  },
  {
    title: "Private Chef & Custom Dining",
    copy: "In-villa chef evenings for family celebrations, retreats, and unhurried dinners after a day on the sand.",
  },
] as const;

const WONDERS = [
  {
    title: "El Pinacate & Gran Desierto de Altar Biosphere Reserve",
    copy: "A UNESCO World Heritage landscape about 20 minutes away, with volcanic maar craters, lava fields, and towering star sand dunes.",
  },
  {
    title: "Morua Estuary & Punta Roja Oyster Farm",
    copy: "About 15 minutes away: serene kayaking through 2,700 acres of wetlands, more than 140 bird species, and fresh sustainable oyster tastings.",
  },
  {
    title: "Low-Tide Tide Pools",
    copy: "Natural rocky pools that fill with hermit crabs, anemones, and marine life when the tide drops. An easy outing for families.",
  },
  {
    title: "Sand Dune Hiking & Desert Trails",
    copy: "Rolling Sonoran Desert landscapes sit just minutes inland, with room for a quiet morning walk or a longer dune hike.",
  },
] as const;

const DINING = [
  {
    vibe: "Upscale & Sunset Dining",
    places: [
      { name: "Mare Blu Ristorante", note: "Ocean-view Italian and seafood" },
      { name: "Pane Vino Ristorante", note: "Cozy Italian and coastal seafood" },
      { name: "Chef Mickey's Place", note: "Creative fine dining" },
      { name: "Garufa Steakhouse", note: "Premier cuts and steaks" },
    ],
  },
  {
    vibe: "Local Favorites & Coastal Casual",
    places: [
      { name: "Aqui Es Con Flavio", note: "Malecón sunset views and fresh seafood" },
      { name: "The Friendly Dolphin", note: "Classic Rocky Point seafood" },
      { name: "La Curva", note: "A 30-plus-year local staple for steaks, seafood, and margaritas" },
      { name: "Latitude 31", note: "A casual coastal spot" },
    ],
  },
  {
    vibe: "Breakfast, Coffee & Local Gems",
    places: [
      { name: "Kaffeehaus", note: "European bakery, pastries, and coffee" },
      { name: "Pollo Lucas", note: "Famous citrus-marinated charbroiled chicken" },
      { name: "Max's Cafe & Lolita's Restaurant", note: "Hearty local breakfasts" },
      { name: "Candy Cake", note: "Homemade pastries and coffee" },
    ],
  },
] as const;

export function ConciergeGuide() {
  return (
    <section className="section" id="concierge" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Casa Mareas Concierge</p>
          <h2>Concierge Add-Ons & Things to Do in Rocky Point</h2>
          <p>
            There is a full week of water, desert, and long dinners waiting just beyond the patio. Tell our Direct
            Reservations Team what you would like arranged, and the concierge can hold the experiences with the house.
          </p>
        </div>

        <h3 className="guide-heading">Concierge Add-Ons We Arrange for You</h3>
        <div className="addon-grid">
          {ADDONS.map((addon) => (
            <article className="guide-card" key={addon.title}>
              <h4>{addon.title}</h4>
              <p className="prose">{addon.copy}</p>
            </article>
          ))}
        </div>

        <h3 className="guide-heading">Explore Rocky Point</h3>
        <p className="prose guide-intro">
          A curated local guide from Casa Mareas. Ask the concierge to plan timing, transport, and reservations around
          your stay.
        </p>

        <h4 className="guide-subhead">Natural Wonders & Adventures</h4>
        <div className="wonder-grid">
          {WONDERS.map((wonder) => (
            <article className="guide-card" key={wonder.title}>
              <h4>{wonder.title}</h4>
              <p className="prose">{wonder.copy}</p>
            </article>
          ))}
        </div>

        <h4 className="guide-subhead">Curated Local Dining Guide</h4>
        <div className="dining-grid">
          {DINING.map((group) => (
            <article className="guide-card dining-card" key={group.vibe}>
              <h4>{group.vibe}</h4>
              <ul>
                {group.places.map((place) => (
                  <li key={place.name}>
                    <strong>{place.name}</strong>
                    <span>{place.note}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="concierge-invite">
          Ready to shape the week?{" "}
          <a href="#inquire">Share your dates with the Casa Mareas Concierge</a> and note the add-ons you would like
          arranged.
        </p>
      </div>
    </section>
  );
}
