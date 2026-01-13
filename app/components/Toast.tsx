'use client';

import React, { useEffect } from 'react';

type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
    message: string;
    type?: ToastType;
    isVisible: boolean;
    onClose: () => void;
    duration?: number;
}

export default function Toast({
    message,
    type = 'info',
    isVisible,
    onClose,
    duration = 3000,
}: ToastProps) {
    useEffect(() => {
        if (isVisible && duration > 0) {
            const timer = setTimeout(onClose, duration);
            return () => clearTimeout(timer);
        }
    }, [isVisible, duration, onClose]);

    if (!isVisible) return null;

    const typeColors = {
        success: 'var(--color-success)',
        error: 'var(--color-error)',
        info: 'var(--color-info)',
        warning: 'var(--color-warning)',
    };

    const typeIcons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠',
    };

    return (
        <div
            role="alert"
            aria-live="polite"
            aria-atomic="true"
            style={{
                position: 'fixed',
                top: 'var(--space-3)',
                right: 'var(--space-3)',
                backgroundColor: typeColors[type],
                color: 'white',
                padding: 'var(--space-2) var(--space-3)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-lg)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                zIndex: 2000,
                animation: 'slideIn 0.3s ease',
                minWidth: '250px',
            }}
        >
            <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{typeIcons[type]}</span>
            <span style={{ flex: 1 }}>{message}</span>
            <button
                onClick={onClose}
                aria-label="Close notification"
                style={{
                    background: 'none',
                    border: 'none',
                    color: 'white',
                    fontSize: '1.25rem',
                    cursor: 'pointer',
                    padding: '0',
                }}
            >
                ×
            </button>
        </div>
    );
}
