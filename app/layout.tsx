import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "SafeTime Scheduler - Never Post at the Same Time",
  description: "A smart scheduling app that helps content creators avoid posting conflicts across YouTube, Instagram, and TikTok.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* Skip to Content Link - Accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Header / Navigation */}
        <header
          style={{
            backgroundColor: 'var(--color-primary)',
            color: 'white',
            padding: 'var(--space-2) 0',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <nav className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Link
              href="/"
              style={{
                fontSize: 'var(--font-size-large)',
                fontWeight: '700',
                textDecoration: 'none',
                color: 'white'
              }}
            >
              SafeTime Scheduler
            </Link>

            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
              <Link
                href="/"
                className="nav-link"
                style={{
                  textDecoration: 'none',
                  color: 'white',
                  fontWeight: '500',
                }}
              >
                Home
              </Link>
              <Link
                href="/schedule"
                className="nav-link"
                style={{
                  textDecoration: 'none',
                  color: 'white',
                  fontWeight: '500',
                }}
              >
                Schedule
              </Link>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <div id="main-content" role="main">
          {children}
        </div>

        {/* Footer */}
        <footer
          style={{
            backgroundColor: 'var(--color-bg-secondary)',
            color: 'var(--color-text-secondary)',
            padding: 'var(--space-3) 0',
            marginTop: 'var(--space-6)',
            textAlign: 'center',
            fontSize: 'var(--font-size-small)',
          }}
        >
          <div className="container">
            <p style={{ margin: 0 }}>
              © 2026 SafeTime Scheduler. Built with ❤️
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
