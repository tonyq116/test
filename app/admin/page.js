import { isAdminAuthenticated } from "../../lib/auth";
import { getAllTripsRaw } from "../../lib/trips";

export const dynamic = "force-dynamic";

function LoginView({ message }) {
  return (
    <section className="admin">
      <h1>Admin Login</h1>
      {message ? <p className="msg">{message}</p> : null}
      <form action="/api/admin/login" method="post" className="panel">
        <label>
          Username
          <input name="username" type="text" required defaultValue="raman" />
        </label>
        <label>
          Password
          <input name="password" type="password" required />
        </label>
        <button type="submit">Sign in</button>
      </form>
    </section>
  );
}

function Dashboard({ trips, message }) {
  return (
    <section className="admin">
      <div className="admin-head">
        <h1>Admin Dashboard</h1>
        <form action="/api/admin/logout" method="post">
          <button type="submit">Logout</button>
        </form>
      </div>

      {message ? <p className="msg">{message}</p> : null}

      <div className="panel">
        <h2>Upload or Update Trip JSON</h2>
        <p>Paste JSON or upload a `.json` file. JSON file content takes priority.</p>
        <form action="/api/admin/trips/upsert" method="post" encType="multipart/form-data">
          <label>
            JSON file
            <input type="file" name="jsonFile" accept=".json,application/json" />
          </label>
          <label>
            JSON text
            <textarea name="payload" rows={14} placeholder='{"type":"trip","slug":"my-trip"}' />
          </label>
          <button type="submit">Save Trip</button>
        </form>
      </div>

      <div className="panel">
        <h2>Upload Trip Images</h2>
        <form action="/api/admin/media/upload" method="post" encType="multipart/form-data">
          <label>
            Trip slug
            <input name="slug" type="text" required placeholder="ladakh-ultimate-road-trip" />
          </label>
          <label>
            Files
            <input name="files" type="file" multiple required accept="image/*" />
          </label>
          <button type="submit">Upload Media</button>
        </form>
      </div>

      <div className="panel">
        <h2>Existing Trips</h2>
        <div className="trip-admin-list">
          {trips.map((trip) => (
            <article key={trip.slug} className="trip-admin-item">
              <div className="trip-admin-info">
                <h3>{trip.title}</h3>
                <p className="muted">{trip.slug}</p>
              </div>
              <div className="trip-admin-actions">
                <a href={`/trips/${trip.slug}`} className="button">
                  View
                </a>
                <a href={`/api/admin/trips/${trip.slug}/export`} className="button button-secondary">
                  Export JSON
                </a>
                <form
                  action={`/api/admin/trips/${trip.slug}/replace`}
                  method="post"
                  encType="multipart/form-data"
                  className="inline-form replace-form"
                >
                  <label>
                    Replace JSON
                    <input type="file" name="jsonFile" required accept=".json,application/json" />
                  </label>
                  <button type="submit">Replace</button>
                </form>
                <form action={`/api/admin/trips/${trip.slug}/delete`} method="post" className="inline-form">
                  <button type="submit" className="button-danger">
                    Delete
                  </button>
                </form>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AdminPage({ searchParams }) {
  const message = searchParams?.msg ? decodeURIComponent(searchParams.msg) : "";
  if (!isAdminAuthenticated()) {
    return <LoginView message={message} />;
  }

  const trips = getAllTripsRaw();
  return <Dashboard trips={trips} message={message} />;
}
