'use client';

import React from 'react';

interface EmptyStateProps {
    title: string;
    message: string;
    actionLabel?: string;
    onAction?: () => void;
}

export default function EmptyState({ title, message, actionLabel, onAction }: EmptyStateProps) {
    return (
        <div
            style={{
                textAlign: 'center',
                padding: 'var(--space-6)',
                color: 'var(--color-text-secondary)',
            }}
        >
            <div style={{ fontSize: '4rem', marginBottom: 'var(--space-2)' }}>📅</div>
            <h3 style={{ fontSize: 'var(--font-size-large)', fontWeight: '600', color: 'var(--color-text)', marginBottom: 'var(--space-1)' }}>
                {title}
            </h3>
            <p style={{ marginBottom: 'var(--space-3)' }}>{message}</p>
            {actionLabel && onAction && (
                <button
                    onClick={onAction}
                    style={{
                        padding: 'var(--space-2) var(--space-3)',
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        border: 'none',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        fontSize: 'var(--font-size-base)',
                        fontWeight: '500',
                    }}
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
}
