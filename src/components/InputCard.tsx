import React from 'react';
import type { LawnCareInput } from '../logic/lawnCareCalculations';

interface InputCardProps {
    values: LawnCareInput;
    onChange: (field: string, value: string | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    const handleServiceChange = (service: keyof LawnCareInput['services'], checked: boolean) => {
        onChange(`services.${service}`, checked);
    };

    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="lawnSize">Lawn Size</label>
                    <select
                        id="lawnSize"
                        value={values.lawnSize}
                        onChange={(e) => onChange('lawnSize', e.target.value)}
                    >
                        <option value="small">Small (under 5,000 sq ft)</option>
                        <option value="medium">Medium (5,000-10,000 sq ft)</option>
                        <option value="large">Large (10,000-20,000 sq ft)</option>
                        <option value="extra-large">Extra Large (20,000+ sq ft)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="frequency">Service Frequency</label>
                    <select
                        id="frequency"
                        value={values.frequency}
                        onChange={(e) => onChange('frequency', e.target.value)}
                    >
                        <option value="weekly">Weekly</option>
                        <option value="bi-weekly">Bi-Weekly</option>
                        <option value="monthly">Monthly</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="propertyType">Property Type</label>
                    <select
                        id="propertyType"
                        value={values.propertyType}
                        onChange={(e) => onChange('propertyType', e.target.value)}
                    >
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="terrain">Terrain</label>
                    <select
                        id="terrain"
                        value={values.terrain}
                        onChange={(e) => onChange('terrain', e.target.value)}
                    >
                        <option value="flat">Flat</option>
                        <option value="moderate">Moderate Slope</option>
                        <option value="steep">Steep / Complex</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="subscription">Subscription Plan</label>
                    <select
                        id="subscription"
                        value={values.subscription}
                        onChange={(e) => onChange('subscription', e.target.value)}
                    >
                        <option value="one-time">One-Time Service</option>
                        <option value="seasonal">Seasonal Contract</option>
                        <option value="year-round">Year-Round Contract</option>
                    </select>
                </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
                <label style={{ marginBottom: 'var(--space-3)', display: 'block' }}>Services Included</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'var(--space-3)' }}>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="mowing"
                            checked={values.services.mowing}
                            disabled
                        />
                        <label htmlFor="mowing">Mowing (included)</label>
                    </div>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="edging"
                            checked={values.services.edging}
                            onChange={(e) => handleServiceChange('edging', e.target.checked)}
                        />
                        <label htmlFor="edging">Edging & Trimming</label>
                    </div>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="fertilization"
                            checked={values.services.fertilization}
                            onChange={(e) => handleServiceChange('fertilization', e.target.checked)}
                        />
                        <label htmlFor="fertilization">Fertilization</label>
                    </div>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="weedControl"
                            checked={values.services.weedControl}
                            onChange={(e) => handleServiceChange('weedControl', e.target.checked)}
                        />
                        <label htmlFor="weedControl">Weed Control</label>
                    </div>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="leafRemoval"
                            checked={values.services.leafRemoval}
                            onChange={(e) => handleServiceChange('leafRemoval', e.target.checked)}
                        />
                        <label htmlFor="leafRemoval">Leaf Removal</label>
                    </div>
                </div>
            </div>
        </div>
    );
};
