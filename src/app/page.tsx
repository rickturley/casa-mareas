import Link from "next/link";
import { ExperienceTabs } from "@/components/ExperienceTabs";
import { InquiryForm } from "@/components/InquiryForm";
import { PhotoGallery } from "@/components/PhotoGallery";
import { SiteHeader } from "@/components/SiteHeader";

const OWNER_EMAIL = "rick@theturleyteam.com";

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
              A private beachfront estate on a wide, quiet stretch of the Sea of Cortez. Book direct with the owner.
              Zero platform fees.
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
                The estate is reserved as a whole. Choose the stay that matches your group, then send dates directly to
                the owner.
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

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="video-block">
              <div className="video-frame">
                <img
                  src="/photos/terrace-pergola-ocean.jpg"
                  alt="Oceanfront terrace at Casa Mareas, ready for the upcoming walkthrough film"
                />
                <div className="play-mark" aria-hidden="true">
                  <span>▶</span>
                </div>
              </div>
              <div className="video-copy">
                <p className="eyebrow">Coming soon</p>
                <h2>Property Walkthrough Video — Coming Soon</h2>
                <p>
                  A filmed walkthrough of the estate is in preparation. This space is reserved for those clips, so
                  guests can move from the beach gate through the patio, rooms, and casita before they inquire.
                </p>
              </div>
            </div>
          </div>
        </section>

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
              <h2>Tell Rick the dates, and the house can be held for your group.</h2>
              <p>
                This inquiry goes to the owner, not a booking platform. Share the stay you have in mind, from a
                weekend on the sand to a retreat, offsite, or winter month.
              </p>
              <p style={{ marginTop: "1rem" }}>
                Prefer to write first?{" "}
                <a href={`mailto:${OWNER_EMAIL}`} style={{ color: "var(--gold)" }}>
                  {OWNER_EMAIL}
                </a>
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
            <p>Direct owner contact</p>
            <p>
              Rick Turley · <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>
            </p>
            <p>
              <Link href="/inquiries">Owner inquiry desk</Link>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
