"use client";

import { useState } from "react";

const EXPERIENCES = [
  {
    id: "wellness",
    label: "Wellness & Yoga",
    title: "Wellness and yoga retreats",
    image: "/photos/lifestyle-yoga-lawn.jpg",
    alt: "Morning yoga on the beachfront lawn at Casa Mareas",
    copy: "The private walled patio opens onto a wide, quiet beach. The artificial lawn gives a retreat group room for morning flows, while the separate 2-bedroom casita can house facilitators apart from the main house.",
    points: [
      "Oceanfront lawn for morning flows",
      "Quiet beach walks on the Sea of Cortez",
      "Separate 2-bedroom casita for facilitators",
      "Quiet hours from 10:00 PM to 7:00 AM",
    ],
  },
  {
    id: "corporate",
    label: "Executive Offsites",
    title: "Executive and corporate offsites",
    image: "/photos/lifestyle-patio-sunset-lounge.jpg",
    alt: "Beachfront patio sunset lounge at Casa Mareas",
    copy: "Reserve the full estate for a private buyout. The open-concept kitchen and living area give a leadership team one shared room to work and dine, and the beachfront patio is there when the day moves outside.",
    points: [
      "Private 6-bedroom estate buyout",
      "Open gathering space for meals and conversation",
      "About 4 hours from Phoenix, Scottsdale, or Tucson",
      "A peaceful gated neighborhood, not a party house",
    ],
  },
  {
    id: "family",
    label: "Family Gatherings",
    title: "Milestone and family gatherings",
    image: "/photos/lifestyle-sunset-dinner.jpg",
    alt: "Sunset al-fresco dinner on the oceanfront terrace",
    copy: "The main house and casita let several generations stay together without sharing every room. Meals can move from the ocean-view dining table to the beachfront patio, with sunset light over the Sea of Cortez.",
    points: [
      "Main house plus separate 2-bedroom casita",
      "Sleeps up to 14 guests",
      "Beachfront dining and sunset views",
      "Rooftop margarita deck above the patio",
    ],
  },
  {
    id: "winter",
    label: "Winter Monthly Stays",
    title: "Winter sun and extended stays",
    image: "/photos/lifestyle-morning-coffee.jpg",
    alt: "Ocean-view morning coffee at Casa Mareas",
    copy: "Casa Mareas suits travelers from the US, Canada, and farther afield who want a longer stretch of beachfront living. Mornings can start with coffee looking out to the Sea of Cortez, and slower afternoons can move to the swim spa.",
    points: [
      "Direct beachfront on a quiet stretch of sand",
      "Four ocean-view bedrooms in the main house",
      "Rooftop margarita deck and upper-deck access",
      "Swim spa for slower days by the water",
    ],
  },
] as const;

export function ExperienceTabs() {
  const [active, setActive] = useState<(typeof EXPERIENCES)[number]["id"]>("wellness");
  const current = EXPERIENCES.find((item) => item.id === active) ?? EXPERIENCES[0];

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Stay experiences">
        {EXPERIENCES.map((item) => (
          <button
            key={item.id}
            className="tab"
            type="button"
            role="tab"
            aria-selected={item.id === active}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <article className="experience-panel" role="tabpanel">
        <img src={current.image} alt={current.alt} />
        <div className="experience-copy">
          <p className="eyebrow">Designed for the way you gather</p>
          <h3>{current.title}</h3>
          <p className="prose">{current.copy}</p>
          <ul>
            {current.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <a className="btn btn-navy" href="#inquire">
            Plan this stay
          </a>
        </div>
      </article>
    </div>
  );
}
