import Link from "next/link";
import { ConciergeGuide } from "@/components/ConciergeGuide";
import { ExperienceTabs } from "@/components/ExperienceTabs";
import { InquiryForm } from "@/components/InquiryForm";
import { PhotoGallery } from "@/components/PhotoGallery";
import { SiteHeader } from "@/components/SiteHeader";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#inquire">
        Skip to inquiry form
      </a>
      <SiteHeader />
      <main id="top">
        <section className="hero" aria-label="Casa Mareas beachfront estate">
          <img
            src="/photos/hero-drone-estate.jpg"
            alt="Drone view of Casa Mareas, the walled oceanfront patio, and the Sea of Cortez beach"
          />
          <div className="hero-shade" />
          <div className="wrap hero-copy">
            <p className="eyebrow">Playa Encanto · Puerto Peñasco, Sonora</p>
            <h1>Casa Mareas</h1>
            <p className="lead">
              A private beachfront estate on a wide, quiet stretch of the Sea of Cortez. Reserve with the Casa Mareas
              Concierge. Zero platform fees.
            </p>
            <div className="hero-actions">
              <a className="btn btn-gold" href="#inquire">
                Request your dates
              </a>
              <a className="btn btn-ghost" href="#estate">
                Explore the estate
              </a>
            </div>
          </div>
        </section>

        <section className="value-strip" aria-label="Estate highlights">
          <ul className="wrap">
            <li>6 Bedrooms + 2BR Casita</li>
            <li>Sleeps 14</li>
            <li>Direct Beachfront</li>
            <li>Zero Platform Fees</li>
          </ul>
        </section>

        <section className="ocean-banner" aria-label="Ocean view from the upper deck">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/photos/playa-encanto-coast.jpg"
          >
            <source src="/videos/ocean-view.mp4" type="video/mp4" />
          </video>
          <div className="ocean-banner-shade" />
          <div className="wrap ocean-banner-copy">
            <p className="eyebrow">From the upper deck</p>
            <h2>Turquoise water, held in a quiet loop of light.</h2>
            <p>The Sea of Cortez sits just beyond the estate, close enough to hear from the rooftop and the patio.</p>
          </div>
        </section>

        <section className="section" id="estate">
          <div className="wrap estate-grid">
            <div className="estate-photo">
              <img
                src="/photos/aerial-house-casita.jpg"
                alt="Aerial view of the Casa Mareas main house and separate casita with the ocean behind"
              />
            </div>
            <div>
              <p className="eyebrow">The estate</p>
              <h2>A main house and casita, held for one gathering.</h2>
              <p className="prose">
                Casa Mareas is a private 6-bedroom beachfront estate in a gated community in Playa Encanto. Four
                ocean-view bedrooms sit in the main house, with a separate 2-bedroom casita for the rest of the party.
              </p>
              <div className="fact-grid">
                <div className="fact">
                  <strong>6</strong>
                  <span>Bedrooms, including the casita</span>
                </div>
                <div className="fact">
                  <strong>7</strong>
                  <span>Beds across the estate</span>
                </div>
                <div className="fact">
                  <strong>5 + 2</strong>
                  <span>Full baths and half baths</span>
                </div>
                <div className="fact">
                  <strong>14</strong>
                  <span>Guests, maximum</span>
                </div>
              </div>
              <ul className="amenity-list">
                <li>Direct beachfront</li>
                <li>Walled oceanfront patio</li>
                <li>Artificial lawn</li>
                <li>Covered lounge and pergola</li>
                <li>Outdoor picnic table</li>
                <li>Ocean-view dining</li>
                <li>Upper-deck access</li>
                <li>Rooftop margarita deck</li>
                <li>Swim spa</li>
                <li>Pet-friendly</li>
                <li>Non-smoking</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="experiences" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">How guests use the house</p>
              <h2>Retreats, offsites, family weeks, and winter stays.</h2>
              <p>
                The estate is reserved as a whole. Choose the stay that matches your group, then send dates to the
                Direct Reservations Team.
              </p>
            </div>
            <ExperienceTabs />
          </div>
        </section>

        <section className="section" id="gallery" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">The house and the stay</p>
              <h2>Beach, patio, rooms, and the way a week here can feel.</h2>
              <p>Estate photographs sit alongside lifestyle views of the lawn, patio, terrace, swim spa, and ocean-view rooms.</p>
            </div>
            <PhotoGallery />
          </div>
        </section>

        <section className="section" id="tour" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Video showcase</p>
              <h2>Tour Casa Mareas</h2>
              <p>
                Walk the beachfront patio, the covered swim spa, the circular table, the path to the sand, and the
                stairs to the rooftop deck.
              </p>
            </div>
            <div className="tour-showcase">
              <div className="tour-player">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/photos/patio-stairs-ocean.jpg"
                  aria-label="Vertical walkthrough of the Casa Mareas beachfront patio"
                >
                  <source src="/videos/patio-tour.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="tour-copy">
                <p className="eyebrow">Patio walkthrough</p>
                <h3>From the lawn to the rooftop deck</h3>
                <p className="prose">
                  This 25-second film follows the outdoor rooms guests actually use: the covered swim spa, the round
                  gathering table, direct beach access, and the stairs that rise to the rooftop margarita deck.
                </p>
                <ul className="amenity-list">
                  <li>Beachfront patio</li>
                  <li>Covered swim spa</li>
                  <li>Circular table</li>
                  <li>Direct beach access</li>
                  <li>Rooftop deck stairs</li>
                </ul>
                <a className="btn btn-navy" href="#inquire">
                  Ask the concierge to hold your dates
                </a>
              </div>
            </div>
          </div>
        </section>

        <ConciergeGuide />

        <section className="section" id="getting-here" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Getting here</p>
              <h2>Playa Encanto, a short flight or a desert drive from the Southwest.</h2>
              <p>
                Casa Mareas sits in a private gated beachfront community in Playa Encanto, Sonora. Drive times below
                are typical and do not include the border wait. The usual crossing is Lukeville, Arizona, into Sonoyta,
                then Mexico Highway 8.
              </p>
            </div>
            <div className="drive-grid">
              <article className="drive-card">
                <strong>~4 hrs</strong>
                <span>Phoenix and Scottsdale</span>
              </article>
              <article className="drive-card">
                <strong>~4 hrs</strong>
                <span>Tucson</span>
              </article>
              <article className="drive-card">
                <strong>~7–7.5 hrs</strong>
                <span>San Diego</span>
              </article>
              <article className="drive-card">
                <strong>~8–9 hrs</strong>
                <span>Las Vegas</span>
              </article>
            </div>
            <div className="guide-grid">
              <article className="guide-card">
                <h3>By air</h3>
                <p className="prose">
                  Travelers from the US, Canada, and abroad commonly fly into Phoenix (PHX) or Tucson (TUS), then
                  continue by car to Puerto Peñasco. Plan the last stretch so you cross the border during posted port
                  hours.
                </p>
              </article>
              <article className="guide-card">
                <h3>On the Sea of Cortez</h3>
                <p className="prose">
                  Days here are simple: sunset beach walks, kayaking on calm water, fishing, and dinner in Puerto
                  Peñasco, about a short drive from Playa Encanto.
                </p>
              </article>
            </div>
            <aside className="note-card">
              <p className="eyebrow">Community guidelines</p>
              <p className="prose">
                Quiet hours are 10:00 PM to 7:00 AM. The gated PENCA neighborhood is kept for peaceful retreats,
                executive offsites, family gatherings, and extended stays. Loud parties and fireworks are not welcome.
              </p>
            </aside>
          </div>
        </section>

        <section className="section inquiry" id="inquire">
          <div className="wrap inquiry-layout">
            <div>
              <p className="eyebrow">Book direct</p>
              <h2>Share your dates with the Casa Mareas Concierge.</h2>
              <p>
                This inquiry goes to our Direct Reservations Team, not a booking platform. Share the stay you have in
                mind, from a weekend on the sand to a retreat, offsite, or winter month.
              </p>
              <p style={{ marginTop: "1rem" }}>
                Our Casa Mareas Concierge team will follow up personally with availability, tailored rates, and optional
                experience add-ons.
              </p>
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div>
            <strong>Casa Mareas</strong>
            <p>Playa Encanto, Puerto Peñasco, Sonora, Mexico</p>
          </div>
          <div>
            <p>Casa Mareas Concierge</p>
            <p>Direct Reservations Team</p>
            <p>
              <Link href="/inquiries">Concierge inquiry desk</Link>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
