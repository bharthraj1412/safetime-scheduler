'use client';

import React from 'react';

interface Column<T extends object> {
    key: Extract<keyof T, string>;
    label: string;
}

interface TableProps<T extends object> {
    columns: Column<T>[];
    data: T[];
    onEdit?: (item: T) => void;
    onDelete?: (item: T) => void;
}

export default function Table<T extends object>({ columns, data, onEdit, onDelete }: TableProps<T>) {
    if (data.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: 'var(--space-4)', color: 'var(--color-text-secondary)' }}>
                No data available
            </div>
        );
    }

    return (
        <div style={{ overflowX: 'auto' }}>
            <table
                style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    backgroundColor: 'white',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-sm)',
                }}
            >
                <thead>
                    <tr style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                style={{
                                    padding: 'var(--space-2)',
                                    textAlign: 'left',
                                    fontWeight: '600',
                                    color: 'var(--color-text)',
                                    borderBottom: '2px solid var(--color-border)',
                                }}
                            >
                                {column.label}
                            </th>
                        ))}
                        {(onEdit || onDelete) && (
                            <th
                                style={{
                                    padding: 'var(--space-2)',
                                    textAlign: 'right',
                                    fontWeight: '600',
                                    color: 'var(--color-text)',
                                    borderBottom: '2px solid var(--color-border)',
                                }}
                            >
                                Actions
                            </th>
                        )}
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => {
                        const row = item as T & { id?: string | number; platform?: string };
                        return (
                            <tr
                                key={row.id || index}
                                style={{ borderBottom: '1px solid var(--color-border)' }}
                            >
                                {columns.map((column) => (
                                    <td
                                        key={column.key}
                                        style={{ padding: 'var(--space-2)', color: 'var(--color-text)' }}
                                    >
                                        {item[column.key] as React.ReactNode}
                                    </td>
                                ))}
                                {(onEdit || onDelete) && (
                                    <td style={{ padding: 'var(--space-2)', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: 'var(--space-1)', justifyContent: 'flex-end' }}>
                                            {onEdit && (
                                                <button
                                                    onClick={() => onEdit(item)}
                                                    style={{
                                                        padding: 'var(--space-1) var(--space-2)',
                                                        backgroundColor: 'var(--color-primary)',
                                                        color: 'white',
                                                        border: 'none',
                                                        borderRadius: 'var(--radius-sm)',
                                                        cursor: 'pointer',
                                                        fontSize: 'var(--font-size-small)',
                                                    }}
                                                    aria-label={`Edit ${row.platform || 'item'}`}
                                                >
                                                    Edit
                                                </button>
                                            )}
                                            {onDelete && (
                                                <button
                                                    onClick={() => onDelete(item)}
                                                    style={{
                                                        padding: 'var(--space-1) var(--space-2)',
                                                        backgroundColor: 'var(--color-error)',
                                                        color: 'white',
                                                        border: 'none',
                                                        borderRadius: 'var(--radius-sm)',
                                                        cursor: 'pointer',
                                                        fontSize: 'var(--font-size-small)',
                                                    }}
                                                    aria-label={`Delete ${row.platform || 'item'}`}
                                                >
                                                    Delete
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                )}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
