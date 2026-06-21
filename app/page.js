import { getPublishedTrips } from "../lib/trips";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const trips = getPublishedTrips();
  const featured = trips[0];

  return (
    <section className="home">
      <section className="hero-banner">
        <img
          src="/media/trips/ladakh-ultimate-road-trip/hero-banner.jpg"
          alt="Ladakh adventure landscape"
          className="hero-banner-image"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <img
            src="/media/trips/ladakh-ultimate-road-trip/logo-peakcore.png"
            alt="Peak Core India logo"
            className="hero-logo"
          />
          <p className="eyebrow">TREKS · ADVENTURE · GROUPS</p>
          <h1>Himalayan Expeditions Crafted For Real Adventure</h1>
          <p>
            Discover handpicked group and private circuits with day-wise plans, stays, support, and transparent
            inclusions.
          </p>
          {featured ? (
            <a href={`/trips/${featured.slug}`} className="button">
              Explore Featured Trip
            </a>
          ) : null}
        </div>
      </section>

      <section className="section-head">
        <h2>Current Trip Offerings</h2>
        <p>Published itineraries from our filesystem-driven travel CMS.</p>
      </section>

      <section className="columns">
        <article className="panel">
          <h3>Curated Routes</h3>
          <p className="muted">Every itinerary is route-tested for altitude, drive windows, and seasonal road conditions.</p>
        </article>
        <article className="panel">
          <h3>Transparent Inclusions</h3>
          <p className="muted">Clear inclusions and exclusions so travelers know exactly what is covered before booking.</p>
        </article>
        <article className="panel">
          <h3>Local Ground Support</h3>
          <p className="muted">Logistics-first operations with permits, stays, and backup support planned in advance.</p>
        </article>
      </section>

      <div className="grid">
        {trips.map((trip) => (
          <article key={trip.slug} className="card">
            {trip.hero?.image ? (
              <img src={trip.hero.image} alt={trip.title} className="card-image" />
            ) : null}
            <div className="card-body">
              <h2>{trip.title}</h2>
              <p className="muted">{trip.subtitle}</p>
              <p className="pill">
                {trip.duration?.nights}N / {trip.duration?.days}D
              </p>
              <a href={`/trips/${trip.slug}`} className="button">
                View itinerary
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
