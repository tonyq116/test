import "./globals.css";

export const metadata = {
  title: "Peak Core India",
  description: "Adventure itineraries and overland expeditions."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <header className="site-header">
          <a href="/" className="brand">
            <img
              src="/media/trips/ladakh-ultimate-road-trip/logo-peakcore.png"
              alt="Peak Core India"
              className="brand-logo"
            />
            <span className="brand-text">Peak Core India</span>
          </a>
          <nav>
            <a href="/">Trips</a>
          </nav>
        </header>
        <main className="page">{children}</main>
      </body>
    </html>
  );
}
