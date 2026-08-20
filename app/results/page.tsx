'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useStore } from '../store/store';
import type { ScheduledPost } from '../store/store';
import Card from '../components/Card';
import Button from '../components/Button';
import Toast from '../components/Toast';

function ResultsContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { addPost, checkConflict } = useStore();

    const [toast, setToast] = useState<{ visible: boolean; message: string; type: 'success' | 'error' | 'info' }>({
        visible: false,
        message: '',
        type: 'info',
    });

    // Extract params
    const date = searchParams.get('date') || '';
    const time = searchParams.get('time') || '';
    const platformParam = searchParams.get('platform') || 'YouTube';
    const platforms: ScheduledPost['platform'][] = ['YouTube', 'Instagram', 'TikTok'];
    const platform: ScheduledPost['platform'] = platforms.includes(platformParam as ScheduledPost['platform'])
        ? platformParam as ScheduledPost['platform']
        : 'YouTube';
    const hasConflict = searchParams.get('hasConflict') === 'true';
    const suggestedTime = searchParams.get('suggestedTime') || '';
    const conflictCount = parseInt(searchParams.get('conflictCount') || '0');

    const handleConfirmSchedule = () => {
        addPost({
            platform,
            date,
            time,
        });

        setToast({ visible: true, message: 'Post scheduled successfully!', type: 'success' });

        setTimeout(() => {
            router.push('/schedule');
        }, 1500);
    };

    const handleUseSuggestedTime = () => {
        if (!suggestedTime) return;

        // Parse suggested time (format: "YYYY-MM-DD at HH:mm")
        const [suggestedDate, , suggestedTimeOnly] = suggestedTime.split(' ');

        // Check if the suggested time is actually safe
        const result = checkConflict(suggestedDate, suggestedTimeOnly);

        if (!result.hasConflict) {
            addPost({
                platform,
                date: suggestedDate,
                time: suggestedTimeOnly,
            });

            setToast({ visible: true, message: 'Post scheduled at suggested time!', type: 'success' });

            setTimeout(() => {
                router.push('/schedule');
            }, 1500);
        } else {
            setToast({ visible: true, message: 'Suggested time also has conflicts. Please choose manually.', type: 'error' });
        }
    };

    return (
        <main className="container" style={{ paddingTop: 'var(--space-4)', paddingBottom: 'var(--space-4)', minHeight: '80vh' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h1 style={{ marginBottom: 'var(--space-4)', textAlign: 'center' }}>
                    Conflict Check Results
                </h1>

                {/* Requested Time Display */}
                <Card style={{ marginBottom: 'var(--space-3)', textAlign: 'center' }}>
                    <div style={{ fontSize: 'var(--font-size-small)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-1)' }}>
                        Requested Time
                    </div>
                    <div style={{ fontSize: 'var(--font-size-large)', fontWeight: '600', color: 'var(--color-text)' }}>
                        {platform}
                    </div>
                    <div style={{ fontSize: 'var(--font-size-large)', fontWeight: '600', color: 'var(--color-primary)' }}>
                        {date} at {time}
                    </div>
                </Card>

                {/* Conflict Status */}
                {hasConflict ? (
                    <div className="fade-in">
                        <Card style={{
                            marginBottom: 'var(--space-3)',
                            backgroundColor: 'var(--color-accent-light)',
                            borderLeft: '4px solid var(--color-accent)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                <div style={{ fontSize: '2rem' }}>❌</div>
                                <div>
                                    <h2 style={{ fontSize: 'var(--font-size-large)', fontWeight: '600', color: 'var(--color-accent)', marginBottom: 'var(--space-1)' }}>
                                        Conflict Detected
                                    </h2>
                                    <p style={{ color: 'var(--color-text-secondary)', margin: 0 }}>
                                        You have {conflictCount} post{conflictCount > 1 ? 's' : ''} scheduled within 30 minutes of this time.
                                    </p>
                                </div>
                            </div>
                        </Card>

                        {/* Suggested Time */}
                        {suggestedTime && (
                            <Card style={{
                                marginBottom: 'var(--space-3)',
                                backgroundColor: 'var(--color-secondary-light)',
                                borderLeft: '4px solid var(--color-secondary)'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                                    <div style={{ fontSize: '2rem' }}>⭐</div>
                                    <h2 style={{ fontSize: 'var(--font-size-large)', fontWeight: '600', color: 'var(--color-secondary)', margin: 0 }}>
                                        Suggested Safe Time
                                    </h2>
                                </div>
                                <div style={{ fontSize: 'var(--font-size-large)', fontWeight: '600', color: 'var(--color-text)', marginBottom: 'var(--space-3)' }}>
                                    {suggestedTime}
                                </div>
                                <Button variant="secondary" onClick={handleUseSuggestedTime} style={{ width: '100%' }}>
                                    Use This Time
                                </Button>
                            </Card>
                        )}

                        {/* Actions */}
                        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                            <Button variant="outline" onClick={() => router.push('/schedule')} style={{ flex: 1 }}>
                                Go Back & Edit
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="fade-in">
                        <Card style={{
                            marginBottom: 'var(--space-3)',
                            backgroundColor: 'var(--color-secondary-light)',
                            borderLeft: '4px solid var(--color-secondary)',
                            textAlign: 'center'
                        }}>
                            <div style={{ fontSize: '3rem', marginBottom: 'var(--space-2)' }}>✅</div>
                            <h2 style={{ fontSize: 'var(--font-size-large)', fontWeight: '600', color: 'var(--color-secondary)', marginBottom: 'var(--space-1)' }}>
                                Safe Time!
                            </h2>
                            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 0 }}>
                                No conflicts detected. You can schedule this post.
                            </p>
                        </Card>

                        {/* Actions */}
                        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                            <Button variant="outline" onClick={() => router.push('/schedule')} style={{ flex: 1 }}>
                                Go Back
                            </Button>
                            <Button variant="primary" onClick={handleConfirmSchedule} style={{ flex: 1 }}>
                                Confirm & Schedule
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            <Toast
                message={toast.message}
                type={toast.type}
                isVisible={toast.visible}
                onClose={() => setToast({ ...toast, visible: false })}
            />
        </main>
    );
}

export default function ResultsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ResultsContent />
        </Suspense>
    );
}
