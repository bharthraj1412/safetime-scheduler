'use client';

import React from 'react';

interface SkeletonProps {
    width?: string;
    height?: string;
    className?: string;
}

export default function Skeleton({ width = '100%', height = '20px', className = '' }: SkeletonProps) {
    return (
        <div
            className={className}
            style={{
                width,
                height,
                backgroundColor: 'var(--color-bg-secondary)',
                borderRadius: 'var(--radius-sm)',
                animation: 'pulse 1.5s ease-in-out infinite',
            }}
        />
    );
}
