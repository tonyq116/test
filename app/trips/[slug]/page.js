import { notFound } from "next/navigation";
import { getTripBySlug } from "../../../lib/trips";

export const dynamic = "force-dynamic";

export default function TripPage({ params }) {
  const trip = getTripBySlug(params.slug);
  if (!trip || trip.status !== "published") {
    notFound();
  }

  return (
    <article className="trip-page">
      <section className="trip-hero">
        {trip.hero?.image ? <img src={trip.hero.image} alt={trip.title} className="hero" /> : null}
        <div className="trip-hero-body">
          <p className="eyebrow">EXPEDITION ITINERARY</p>
          <h1>{trip.title}</h1>
          <p className="muted">{trip.subtitle}</p>
          <p className="pill">
            {trip.duration?.nights} nights / {trip.duration?.days} days
          </p>
        </div>
      </section>

      <section className="panel section-card">
        <h2>Highlights</h2>
        <ul className="chip-list">
          {trip.highlights?.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="section-card">
        <h2>Day-wise Itinerary</h2>
        <div className="timeline">
          {trip.itineraryDays?.map((day) => (
            <details key={day.day} className="day-card day-accordion">
              <summary className="day-summary">
                <div>
                  <h3>
                    Day {day.day}: {day.title}
                  </h3>
                  <p className="muted">{day.summary}</p>
                </div>
                <span className="day-meta">
                  {day.distanceKm ? `${day.distanceKm} km` : ""} {day.driveTime ? `· ${day.driveTime}` : ""}
                </span>
              </summary>

              <div className="day-content">
                {(day.distanceKm || day.driveTime) && (
                  <p>
                    {day.distanceKm ? `Distance: ${day.distanceKm} km` : ""}{" "}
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
                    <ul>
                      {day.activities.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </>
                ) : null}

                {day.stops?.length ? (
                  <>
                    <h4>Stops</h4>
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
                  </>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="columns section-card">
        <div className="panel">
          <h2>Inclusions</h2>
          <ul>
            {trip.inclusions?.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>: {item.description}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel">
          <h2>Exclusions</h2>
          <ul>
            {trip.exclusions?.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>: {item.description}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="panel section-card">
        <h2>Things to Carry</h2>
        <ul>
          {trip.thingsToCarry?.map((item) => (
            <li key={item.name}>
              <strong>{item.name}</strong>: {item.description}
            </li>
          ))}
        </ul>
      </section>

      <section className="panel section-card">
        <h2>Quick Notes</h2>
        <ul>
          {trip.quickNotes?.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>

      {trip.mediaGallery?.length ? (
        <section className="panel section-card">
          <h2>Trip Gallery</h2>
          <div className="media-strip media-strip-gallery">
            {trip.mediaGallery.map((src) => (
              <figure key={src} className="media-frame">
                <img src={src} alt={trip.title} className="thumb thumb-contain" />
              </figure>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
