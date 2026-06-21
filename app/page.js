import { getPublishedTrips } from "../lib/trips";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const trips = getPublishedTrips();
  const featured = trips[0];
  const featuredGallery = featured?.mediaGallery?.slice(0, 5) || [];
  const totalDays = trips.reduce((sum, trip) => sum + (trip.duration?.days || 0), 0);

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
          <p className="eyebrow">TREKS / OVERLAND / HIGH ALTITUDE</p>
          <h1>Himalayan Expeditions Crafted For Real Adventure</h1>
          <p>
            Cinematic routes, clear day-wise operations, local support, and expedition-grade planning for travelers
            who want the mountains handled with taste and precision.
          </p>
          <div className="hero-actions">
            {featured ? (
              <a href={`/trips/${featured.slug}`} className="button button-light">
                Explore Featured Trip
              </a>
            ) : null}
            <a href="#trips" className="button button-ghost">
              View Departures
            </a>
          </div>
          <div className="hero-metrics" aria-label="Expedition summary">
            <span>
              <strong>{trips.length || 1}</strong>
              Published route
            </span>
            <span>
              <strong>{totalDays || featured?.duration?.days || 9}</strong>
              Planned days
            </span>
            <span>
              <strong>24/7</strong>
              Ground support
            </span>
          </div>
        </div>
      </section>

      <section className="story-band reveal">
        <div>
          <p className="eyebrow">THE PEAK CORE METHOD</p>
          <h2>Routes designed like expedition stories, operated like serious logistics.</h2>
        </div>
        <p>
          Each uploaded trip JSON becomes a polished journey page with highlights, route pacing, gallery moments,
          inclusions, exclusions, and day-wise detail. The CMS stays simple; the traveler experience feels premium.
        </p>
      </section>

      <section className="feature-grid">
        <article className="feature-tile reveal">
          <span>01</span>
          <h3>Route Intelligence</h3>
          <p>Altitude, road windows, and rest days are treated as part of the experience, not afterthoughts.</p>
        </article>
        <article className="feature-tile reveal">
          <span>02</span>
          <h3>Clean Commercials</h3>
          <p>Pricing, inclusions, exclusions, booking flow, and add-ons stay transparent before the first call.</p>
        </article>
        <article className="feature-tile reveal">
          <span>03</span>
          <h3>Field Support</h3>
          <p>Permits, stays, transfer planning, backup support, and route flexibility are built into the package.</p>
        </article>
      </section>

      {featuredGallery.length ? (
        <section className="cinema-gallery reveal" aria-label="Featured expedition gallery">
          <div className="gallery-copy">
            <p className="eyebrow">MOMENTS FROM THE ROUTE</p>
            <h2>Light, altitude, silence, motion.</h2>
          </div>
          <div className="gallery-track">
            {[...featuredGallery, ...featuredGallery].map((src, index) => (
              <figure key={`${src}-${index}`} className="gallery-slide">
                <img src={src} alt={featured?.title || "Expedition gallery"} />
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section-head reveal" id="trips">
        <p className="eyebrow">CURRENT TRIP OFFERINGS</p>
        <h2>Published expeditions</h2>
        <p>Live itineraries rendered from the filesystem-driven travel CMS.</p>
      </section>

      <div className="grid trip-grid">
        {trips.map((trip) => (
          <article key={trip.slug} className="card reveal">
            {trip.hero?.image ? (
              <img src={trip.hero.image} alt={trip.title} className="card-image" />
            ) : null}
            <div className="card-body">
              <p className="eyebrow">FEATURED ROUTE</p>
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
