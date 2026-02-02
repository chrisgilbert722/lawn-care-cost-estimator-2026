import { useState } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { AdContainer } from './components/AdContainer';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { calculateLawnCareCost } from './logic/lawnCareCalculations';
import type { LawnCareInput } from './logic/lawnCareCalculations';

function App() {
  const [values, setValues] = useState<LawnCareInput>({
    lawnSize: 'medium',
    frequency: 'bi-weekly',
    services: {
      mowing: true,
      edging: true,
      fertilization: false,
      weedControl: false,
      leafRemoval: false
    },
    propertyType: 'residential',
    terrain: 'flat',
    subscription: 'seasonal'
  });

  const handleChange = (field: string, value: string | boolean) => {
    if (field.startsWith('services.')) {
      const serviceName = field.split('.')[1] as keyof LawnCareInput['services'];
      setValues(prev => ({
        ...prev,
        services: { ...prev.services, [serviceName]: value }
      }));
    } else {
      setValues(prev => ({ ...prev, [field]: value }));
    }
  };

  const result = calculateLawnCareCost(values);

  return (
    <>
      <main style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <Header />
        <InputCard values={values} onChange={handleChange} />
        <ResultsPanel result={result} frequency={values.frequency} />
        <AdContainer slotId="native-slot-placeholder" sticky={false} />
        <BreakdownTable result={result} />
        <SEOText />
        <Footer />
        <AdContainer slotId="sticky-footer-placeholder" sticky={true} />
      </main>
    </>
  );
}

export default App;
