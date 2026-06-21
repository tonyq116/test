import { notFound } from "next/navigation";
import { getTripBySlug } from "../../../lib/trips";

export const dynamic = "force-dynamic";

export default function TripPage({ params }) {
  const trip = getTripBySlug(params.slug);
  if (!trip || trip.status !== "published") {
    notFound();
  }

  const totalDistance = trip.itineraryDays?.reduce((sum, day) => sum + (day.distanceKm || 0), 0) || 0;
  const gallery = trip.mediaGallery || [];
  const firstPrice = trip.pricing?.packages?.[0]?.pricePerPerson;
  const currency = trip.pricing?.currency || "INR";
  const commandImage = gallery[2] || gallery[0] || trip.hero?.image;
  const startCity = trip.location?.startCity || "Leh";
  const endCity = trip.location?.endCity || startCity;

  return (
    <article className="trip-page">
      <section className="trip-hero">
        {trip.hero?.image ? <img src={trip.hero.image} alt={trip.title} className="hero" /> : null}
        <div className="trip-hero-shade" />
        <div className="trip-hero-body">
          <p className="eyebrow">EXPEDITION ITINERARY</p>
          <h1>{trip.title}</h1>
          <p>{trip.hero?.headline || trip.subtitle}</p>
          <div className="hero-actions">
            <a href="#itinerary" className="button button-light">
              View Route
            </a>
            <a href="#gallery" className="button button-ghost">
              Open Gallery
            </a>
          </div>
          <div className="hero-metrics">
            <span>
              <strong>{trip.duration?.days || "-"}</strong>
              Days
            </span>
            <span>
              <strong>{trip.duration?.nights || "-"}</strong>
              Nights
            </span>
            <span>
              <strong>{totalDistance || "-"}</strong>
              Route km
            </span>
            {firstPrice ? (
              <span>
                <strong>
                  {currency === "INR" ? "INR" : currency} {firstPrice.toLocaleString("en-IN")}
                </strong>
                Starting pp
              </span>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section-card intro-section reveal">
        <div>
          <p className="eyebrow">ROUTE BRIEF</p>
          <h2>{trip.subtitle}</h2>
        </div>
        <ul className="chip-list">
          {trip.highlights?.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="expedition-command reveal">
        {commandImage ? <img src={commandImage} alt={`${trip.title} route mood`} className="command-image" /> : null}
        <div className="command-panel">
          <p className="eyebrow">ROUTE COMMAND</p>
          <h2>One high-altitude circuit, built as a controlled expedition.</h2>
          <div className="command-grid">
            <span>
              <strong>{startCity}</strong>
              Start
            </span>
            <span>
              <strong>{endCity}</strong>
              Finish
            </span>
            <span>
              <strong>{totalDistance || "-"}</strong>
              Road km
            </span>
            <span>
              <strong>{trip.duration?.days || "-"}</strong>
              Field days
            </span>
          </div>
          <p>
            The route moves from acclimatization into passes, valleys, lakes, remote night skies, and a long return
            corridor, with enough pacing to keep the journey beautiful instead of reckless.
          </p>
          <div className="hero-actions">
            <a href="#packages" className="button button-light">
              See Packages
            </a>
            {trip.contact?.phone ? (
              <a href={`tel:${trip.contact.phone.replaceAll(" ", "")}`} className="button button-ghost">
                Call Team
              </a>
            ) : null}
          </div>
        </div>
      </section>

      {trip.staySummary?.length ? (
        <section className="stay-strip reveal">
          {trip.staySummary.map((stay) => (
            <article key={stay.place} className="stay-item">
              <strong>{stay.place}</strong>
              <span>
                {stay.nights} night{stay.nights === 1 ? "" : "s"}
              </span>
            </article>
          ))}
        </section>
      ) : null}

      {gallery.length ? (
        <section className="cinema-gallery trip-gallery-hero reveal" id="gallery" aria-label="Trip gallery">
          <div className="gallery-copy">
            <p className="eyebrow">EXPEDITION GALLERY</p>
            <h2>Every frame tells you what the route feels like.</h2>
          </div>
          <div className="gallery-track">
            {[...gallery, ...gallery].map((src, index) => (
              <figure key={`${src}-${index}`} className="gallery-slide">
                <img src={src} alt={trip.title} />
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section-card timeline-section reveal" id="itinerary">
        <div className="section-head compact">
          <p className="eyebrow">DAY-WISE ITINERARY</p>
          <h2>The route, paced for altitude.</h2>
        </div>
        <div className="timeline">
          {trip.itineraryDays?.map((day) => (
            <details key={day.day} className="day-card day-accordion">
              <summary className="day-summary">
                <span className="day-number">{String(day.day).padStart(2, "0")}</span>
                <div>
                  <h3>{day.title}</h3>
                  <p className="muted">{day.summary}</p>
                </div>
                <span className="day-meta">
                  {day.distanceKm ? `${day.distanceKm} km` : "Rest"} {day.driveTime ? `/ ${day.driveTime}` : ""}
                </span>
              </summary>

              <div className="day-content">
                {(day.distanceKm || day.driveTime) && (
                  <p>
                    {day.distanceKm ? `Distance: ${day.distanceKm} km` : "Altitude pacing day"}{" "}
                    {day.driveTime ? `| Drive: ${day.driveTime}` : ""}
                  </p>
                )}

                {day.media?.length ? (
                  <div className="media-strip">
                    {day.media.map((m) => (
                      <figure key={m.src} className="media-frame">
                        <img src={m.src} alt={m.alt || day.title} className="thumb thumb-contain" />
                      </figure>
                    ))}
                  </div>
                ) : null}

                {day.activities?.length ? (
                  <>
                    <h4>Activities</h4>
                    <ul className="clean-list">
                      {day.activities.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </>
                ) : null}

                {day.stops?.length ? (
                  <>
                    <h4>Stops</h4>
                    <div className="stop-grid">
                      {day.stops.map((stop) => (
                        <div key={stop.name} className="stop">
                          <strong>{stop.name}</strong>
                          <p>{stop.description}</p>
                          {stop.media?.length ? (
                            <div className="media-strip">
                              {stop.media.map((m) => (
                                <figure key={m.src} className="media-frame">
                                  <img src={m.src} alt={m.alt || stop.name} className="thumb thumb-contain" />
                                </figure>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </section>

      {trip.pricing?.packages?.length ? (
        <section className="section-card package-section reveal" id="packages">
          <div className="section-head compact">
            <p className="eyebrow">PACKAGES</p>
            <h2>Choose your expedition format.</h2>
          </div>
          <div className="pricing-grid">
            {trip.pricing.packages.map((item) => (
              <article key={item.name} className="price-card">
                <h3>{item.name}</h3>
                <strong>
                  {currency === "INR" ? "INR" : currency} {item.pricePerPerson?.toLocaleString("en-IN")}
                </strong>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="columns section-card operations-section reveal">
        <div className="info-block">
          <h2>Inclusions</h2>
          <ul className="clean-list">
            {trip.inclusions?.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>: {item.description}
              </li>
            ))}
          </ul>
        </div>
        <div className="info-block">
          <h2>Exclusions</h2>
          <ul className="clean-list">
            {trip.exclusions?.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>: {item.description}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="field-manual reveal">
        <div>
          <p className="eyebrow">FIELD MANUAL</p>
          <h2>Carry what the altitude respects.</h2>
          <ul className="detail-list">
            {trip.thingsToCarry?.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>: {item.description}
              </li>
            ))}
          </ul>
        </div>
        <aside>
          <p className="eyebrow">QUICK NOTES</p>
          <ul className="clean-list">
            {trip.quickNotes?.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </aside>
      </section>
    </article>
  );
}
