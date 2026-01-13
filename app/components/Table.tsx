'use client';

import React from 'react';

interface Column {
    key: string;
    label: string;
}

interface TableProps {
    columns: Column[];
    data: any[];
    onEdit?: (item: any) => void;
    onDelete?: (item: any) => void;
}

export default function Table({ columns, data, onEdit, onDelete }: TableProps) {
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
                    {data.map((item, index) => (
                        <tr
                            key={item.id || index}
                            style={{
                                borderBottom: '1px solid var(--color-border)',
                            }}
                        >
                            {columns.map((column) => (
                                <td
                                    key={column.key}
                                    style={{
                                        padding: 'var(--space-2)',
                                        color: 'var(--color-text)',
                                    }}
                                >
                                    {item[column.key]}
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
                                                aria-label={`Edit ${item.platform || 'item'}`}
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
                                                aria-label={`Delete ${item.platform || 'item'}`}
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </div>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
