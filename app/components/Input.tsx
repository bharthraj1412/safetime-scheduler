'use client';

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLSelectElement> {
    label: string;
    error?: string;
    inputType?: 'text' | 'date' | 'time' | 'select';
    options?: { value: string; label: string }[];
}

export default function Input({
    label,
    error,
    inputType = 'text',
    options,
    className = '',
    id,
    ...props
}: InputProps) {
    const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`;

    const baseStyles = `
    width: 100%;
    padding: var(--space-1) var(--space-2);
    font-family: var(--font-family);
    font-size: var(--font-size-base);
    border: 2px solid var(--color-border);
    border-radius: var(--radius-md);
    transition: all var(--transition-fast);
    background-color: white;
  `;

    const errorStyles = error ? 'border-color: var(--color-error);' : '';

    return (
        <div className={`flex flex-col gap-1 ${className}`}>
            <label
                htmlFor={inputId}
                style={{
                    fontWeight: '500',
                    fontSize: 'var(--font-size-base)',
                    color: error ? 'var(--color-error)' : 'var(--color-text)',
                }}
            >
                {label}
            </label>

            {inputType === 'select' ? (
                <select
                    id={inputId}
                    className={baseStyles}
                    style={{
                        borderColor: error ? 'var(--color-error)' : 'var(--color-border)',
                    }}
                    {...(props as React.SelectHTMLAttributes<HTMLSelectElement>)}
                >
                    {options?.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            ) : (
                <input
                    id={inputId}
                    type={inputType}
                    className={baseStyles}
                    style={{
                        borderColor: error ? 'var(--color-error)' : 'var(--color-border)',
                    }}
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? `${inputId}-error` : undefined}
                    {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
                />
            )}

            {error && (
                <span
                    id={`${inputId}-error`}
                    role="alert"
                    style={{
                        fontSize: 'var(--font-size-small)',
                        color: 'var(--color-error)',
                    }}
                >
                    {error}
                </span>
            )}
        </div>
    );
}
