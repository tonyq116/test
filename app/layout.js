import "./globals.css";

export const metadata = {
  title: "Peak Core India",
  description: "Adventure itineraries and overland expeditions."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Sora:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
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
