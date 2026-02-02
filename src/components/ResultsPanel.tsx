import React from 'react';
import type { LawnCareResult } from '../logic/lawnCareCalculations';

interface ResultsPanelProps {
    result: LawnCareResult;
    frequency: string;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

const getFrequencyLabel = (frequency: string): string => {
    const labels: Record<string, string> = {
        'weekly': 'Weekly Service',
        'bi-weekly': 'Bi-Weekly Service',
        'monthly': 'Monthly Service'
    };
    return labels[frequency] || frequency;
};

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, frequency }) => {
    return (
        <div className="card" style={{ background: 'linear-gradient(135deg, #475569 0%, #334155 100%)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Monthly Lawn Care Cost ({getFrequencyLabel(frequency)})
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-1)' }}>
                    {formatCurrency(result.monthlyLow)} – {formatCurrency(result.monthlyHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.85 }}>
                    {result.visitsPerMonth} visit{result.visitsPerMonth > 1 ? 's' : ''} per month • {formatCurrency(result.perVisitLow)}–{formatCurrency(result.perVisitHigh)} per visit
                </p>
            </div>
        </div>
    );
};
