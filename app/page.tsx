'use client';

import Link from 'next/link';
import Card from './components/Card';
import Button from './components/Button';

export default function Home() {
  return (
    <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="container fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: 'var(--space-4)' }}>
        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: 'var(--space-2)', color: 'var(--color-text)' }}>
            SafeTime Scheduler
          </h1>
          <p style={{ fontSize: 'var(--font-size-large)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
            Never post at the same time again
          </p>
          <Link href="/schedule">
            <Button variant="primary" size="large">
              Start Scheduling
            </Button>
          </Link>
        </div>

        {/* Value Proposition */}
        <Card>
          <h2 style={{ marginBottom: 'var(--space-3)', color: 'var(--color-primary)' }}>
            How It Works
          </h2>
          <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
            <div>
              <h3 style={{ fontSize: 'var(--font-size-large)', fontWeight: '600', marginBottom: 'var(--space-1)' }}>
                ⏰ Schedule Your Posts
              </h3>
              <p style={{ color: 'var(--color-text-secondary)' }}>
                Add your scheduled posts across YouTube, Instagram, and TikTok with specific dates and times.
              </p>
            </div>
            <div>
              <h3 style={{ fontSize: 'var(--font-size-large)', fontWeight: '600', marginBottom: 'var(--space-1)' }}>
                ⚡ Instant Conflict Detection
              </h3>
              <p style={{ color: 'var(--color-text-secondary)' }}>
                Our smart algorithm checks if your new post conflicts with existing ones (within 30 minutes).
              </p>
            </div>
            <div>
              <h3 style={{ fontSize: 'var(--font-size-large)', fontWeight: '600', marginBottom: 'var(--space-1)' }}>
                ✨ Get Smart Suggestions
              </h3>
              <p style={{ color: 'var(--color-text-secondary)' }}>
                When a conflict is detected, we suggest the next available safe time slot automatically.
              </p>
            </div>
          </div>
        </Card>

        {/* Benefits */}
        <div style={{ marginTop: 'var(--space-4)', textAlign: 'center' }}>
          <h3 style={{ fontSize: 'var(--font-size-large)', fontWeight: '600', marginBottom: 'var(--space-2)' }}>
            Why Use SafeTime?
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-3)', marginTop: 'var(--space-3)' }}>
            <Card hover>
              <div style={{ fontSize: '2rem', marginBottom: 'var(--space-1)' }}>⏱️</div>
              <h4 style={{ fontWeight: '600', marginBottom: 'var(--space-1)' }}>Save Time</h4>
              <p style={{ fontSize: 'var(--font-size-small)', color: 'var(--color-text-secondary)' }}>
                No more manual checking
              </p>
            </Card>
            <Card hover>
              <div style={{ fontSize: '2rem', marginBottom: 'var(--space-1)' }}>😌</div>
              <h4 style={{ fontWeight: '600', marginBottom: 'var(--space-1)' }}>Reduce Stress</h4>
              <p style={{ fontSize: 'var(--font-size-small)', color: 'var(--color-text-secondary)' }}>
                Automated conflict prevention
              </p>
            </Card>
            <Card hover>
              <div style={{ fontSize: '2rem', marginBottom: 'var(--space-1)' }}>📈</div>
              <h4 style={{ fontWeight: '600', marginBottom: 'var(--space-1)' }}>Max Engagement</h4>
              <p style={{ fontSize: 'var(--font-size-small)', color: 'var(--color-text-secondary)' }}>
                Optimize posting times
              </p>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
