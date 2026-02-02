import React from 'react';

export const Header: React.FC = () => {
    return (
        <header style={{ textAlign: 'center', marginBottom: 'var(--space-4)' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
                Lawn Care Cost Estimator
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem' }}>
                Estimate your lawn care costs for 2026
            </p>
        </header>
    );
};
