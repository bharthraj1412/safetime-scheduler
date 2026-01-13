'use client';

import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    hover?: boolean;
}

export default function Card({ children, hover = false, className = '', style, ...props }: CardProps) {
    return (
        <div
            className={className}
            style={{
                backgroundColor: 'white',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--space-3)',
                boxShadow: 'var(--shadow-md)',
                transition: 'all var(--transition-normal)',
                ...style,
            }}
            {...props}
            onMouseEnter={(e) => {
                if (hover) {
                    e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                }
            }}
            onMouseLeave={(e) => {
                if (hover) {
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                    e.currentTarget.style.transform = 'translateY(0)';
                }
            }}
        >
            {children}
        </div>
    );
}
