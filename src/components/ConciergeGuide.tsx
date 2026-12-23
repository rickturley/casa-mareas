const ADDONS = [
  {
    title: "Sunset Cruises",
    image: "/images/concierge/sunset-cruise.jpg",
    alt: "Catamaran on the Sea of Cortez at sunset",
    copy: "Evening sails of 1.5 to 2 hours along the Sea of Cortez, with an open bar, music, dolphin spotting, and the Baja sun dropping into the water.",
  },
  {
    title: "Deep Sea Fishing Charters",
    image: "/images/concierge/deep-sea-fishing.jpg",
    alt: "Sportfishing boat running across deep blue water",
    copy: "Private or group sportfishing for grouper, red snapper, corvina, sierra mackerel, dorado, and marlin. Gear, permits, and catch cleaning can be arranged.",
  },
  {
    title: "In-Villa Massages & Wellness",
    image: "/images/concierge/in-villa-massage.jpg",
    alt: "Oceanfront massage table on a Casa Mareas terrace",
    copy: "Private oceanfront or patio massages and wellness sessions, arranged at Casa Mareas so the day never has to leave the estate.",
  },
  {
    title: "Bird Island (Isla San Jorge) Excursions",
    image: "/images/concierge/bird-island.jpg",
    alt: "Snorkeler approaching Bird Island in clear turquoise water",
    copy: "Full-day boat trips to snorkel and kayak alongside sea lions, dolphins, and seabirds in a protected marine sanctuary.",
  },
  {
    title: "Whale Watching (Jan–Mar)",
    image: "/images/concierge/whale-watching.jpg",
    alt: "Whale tail rising from the Sea of Cortez",
    copy: "Seasonal guided Sea of Cortez tours to witness migrating gray and fin whales up close during the winter months.",
  },
  {
    title: "Private Chef & Custom Dining",
    image: "/images/concierge/private-chef.jpg",
    alt: "Sunset seafood dinner set on a beachfront terrace",
    copy: "In-villa chef evenings for family celebrations, retreats, and unhurried dinners after a day on the sand.",
  },
] as const;

const WONDERS = [
  {
    title: "El Pinacate & Gran Desierto de Altar Biosphere Reserve",
    image: "/photos/playa-encanto-coast.jpg",
    alt: "Open coastline and desert horizon near Playa Encanto",
    copy: "A UNESCO World Heritage landscape about 20 minutes away, with volcanic maar craters, lava fields, and towering star sand dunes.",
  },
  {
    title: "Morua Estuary & Punta Roja Oyster Farm",
    image: "/photos/aerial-ocean-front.jpg",
    alt: "Aerial view of the Sea of Cortez toward Casa Mareas",
    copy: "About 15 minutes away: serene kayaking through 2,700 acres of wetlands, more than 140 bird species, and fresh sustainable oyster tastings.",
  },
  {
    title: "Low-Tide Tide Pools",
    image: "/photos/patio-stairs-ocean.jpg",
    alt: "Beachfront patio and ocean edge at Casa Mareas",
    copy: "Natural rocky pools that fill with hermit crabs, anemones, and marine life when the tide drops. An easy outing for families.",
  },
  {
    title: "Sand Dune Hiking & Desert Trails",
    image: "/photos/coastal-entrance-palm.jpg",
    alt: "Coastal entrance and desert light at Casa Mareas",
    copy: "Rolling Sonoran Desert landscapes sit just minutes inland, with room for a quiet morning walk or a longer dune hike.",
  },
] as const;

const DINING = [
  {
    vibe: "Upscale & Sunset Dining",
    image: "/photos/lifestyle-sunset-dinner.jpg",
    alt: "Sunset dinner on the Casa Mareas oceanfront terrace",
    places: [
      { name: "Mare Blu Ristorante", note: "Ocean-view Italian and seafood" },
      { name: "Pane Vino Ristorante", note: "Cozy Italian and coastal seafood" },
      { name: "Chef Mickey's Place", note: "Creative fine dining" },
      { name: "Garufa Steakhouse", note: "Premier cuts and steaks" },
    ],
  },
  {
    vibe: "Local Favorites & Coastal Casual",
    image: "/photos/lifestyle-patio-margaritas-sunset.jpg",
    alt: "Sunset margaritas on the Casa Mareas beachfront patio",
    places: [
      { name: "Aqui Es Con Flavio", note: "Malecón sunset views and fresh seafood" },
      { name: "The Friendly Dolphin", note: "Classic Rocky Point seafood" },
      { name: "La Curva", note: "A 30-plus-year local staple for steaks, seafood, and margaritas" },
      { name: "Latitude 31", note: "A casual coastal spot" },
    ],
  },
  {
    vibe: "Breakfast, Coffee & Local Gems",
    image: "/photos/lifestyle-morning-coffee.jpg",
    alt: "Ocean-view morning coffee at Casa Mareas",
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
            <article className="experience-card" key={addon.title}>
              <div className="experience-card-photo">
                <img src={addon.image} alt={addon.alt} />
              </div>
              <div className="experience-card-copy">
                <h4>{addon.title}</h4>
                <p className="prose">{addon.copy}</p>
              </div>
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
            <article className="experience-card wonder-card" key={wonder.title}>
              <div className="experience-card-photo">
                <img src={wonder.image} alt={wonder.alt} />
              </div>
              <div className="experience-card-copy">
                <h4>{wonder.title}</h4>
                <p className="prose">{wonder.copy}</p>
              </div>
            </article>
          ))}
        </div>

        <h4 className="guide-subhead">Curated Local Dining Guide</h4>
        <div className="dining-grid">
          {DINING.map((group) => (
            <article className="experience-card dining-card" key={group.vibe}>
              <div className="experience-card-photo">
                <img src={group.image} alt={group.alt} />
              </div>
              <div className="experience-card-copy">
                <h4>{group.vibe}</h4>
                <ul>
                  {group.places.map((place) => (
                    <li key={place.name}>
                      <strong>{place.name}</strong>
                      <span>{place.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="concierge-invite">
          Ready to shape the week?{" "}
          <a href="#inquire">Share your dates with the Casa Mareas Concierge</a> and note the add-ons you would like
          arranged. Shuttle details are in <a href="#getting-here">Getting Here & Shuttles</a>.
        </p>
      </div>
    </section>
  );
}
