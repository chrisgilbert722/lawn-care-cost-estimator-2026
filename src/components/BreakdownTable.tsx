import React from 'react';
import type { LawnCareResult } from '../logic/lawnCareCalculations';

interface BreakdownTableProps {
    result: LawnCareResult;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

export const BreakdownTable: React.FC<BreakdownTableProps> = ({ result }) => {
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: 'var(--space-4)', color: 'var(--color-text-primary)' }}>
                Cost Summary
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                        <th style={{ textAlign: 'left', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Period</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Low</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>High</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                        <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>Per Visit</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(result.perVisitLow)}</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(result.perVisitHigh)}</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                        <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>Monthly ({result.visitsPerMonth} visits)</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(result.monthlyLow)}</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(result.monthlyHigh)}</td>
                    </tr>
                    <tr style={{ fontWeight: 600 }}>
                        <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>Annual Estimate</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-accent)' }}>{formatCurrency(result.annualLow)}</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-accent)' }}>{formatCurrency(result.annualHigh)}</td>
                    </tr>
                </tbody>
            </table>

            {result.subscriptionSavingsLow > 0 && (
                <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: '#dcfce7', borderRadius: 'var(--radius-md)', fontSize: '0.875rem' }}>
                    <strong style={{ color: '#166534' }}>Subscription Savings:</strong>{' '}
                    <span style={{ color: '#166534' }}>{formatCurrency(result.subscriptionSavingsLow)}–{formatCurrency(result.subscriptionSavingsHigh)} per month</span>
                </div>
            )}

            <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: 'var(--color-bg-app)', borderRadius: 'var(--radius-md)', fontSize: '0.875rem' }}>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
                    <strong>Services:</strong> {result.servicesSummary.join(', ')}
                </p>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    <strong>Terrain:</strong> {result.terrainNote}
                </p>
            </div>

            <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: 'var(--color-warning)', color: 'white', borderRadius: 'var(--radius-md)', fontSize: '0.8125rem' }}>
                <strong>Plan:</strong> {result.subscriptionNote}
            </div>
        </div>
    );
};
