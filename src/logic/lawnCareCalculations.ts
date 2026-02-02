export interface LawnCareInput {
    lawnSize: 'small' | 'medium' | 'large' | 'extra-large';
    frequency: 'weekly' | 'bi-weekly' | 'monthly';
    services: {
        mowing: boolean;
        edging: boolean;
        fertilization: boolean;
        weedControl: boolean;
        leafRemoval: boolean;
    };
    propertyType: 'residential' | 'commercial';
    terrain: 'flat' | 'moderate' | 'steep';
    subscription: 'one-time' | 'seasonal' | 'year-round';
}

export interface LawnCareResult {
    monthlyLow: number;
    monthlyHigh: number;
    perVisitLow: number;
    perVisitHigh: number;
    annualLow: number;
    annualHigh: number;
    subscriptionSavingsLow: number;
    subscriptionSavingsHigh: number;
    visitsPerMonth: number;
    servicesSummary: string[];
    terrainNote: string;
    subscriptionNote: string;
}

const BASE_COSTS: Record<string, { low: number; high: number }> = {
    'small': { low: 30, high: 50 },
    'medium': { low: 50, high: 80 },
    'large': { low: 80, high: 150 },
    'extra-large': { low: 150, high: 300 }
};

const SERVICE_COSTS: Record<string, { low: number; high: number }> = {
    'edging': { low: 10, high: 25 },
    'fertilization': { low: 40, high: 80 },
    'weedControl': { low: 30, high: 60 },
    'leafRemoval': { low: 50, high: 150 }
};

const TERRAIN_MULTIPLIERS: Record<string, number> = {
    'flat': 1.0,
    'moderate': 1.15,
    'steep': 1.30
};

const SUBSCRIPTION_DISCOUNTS: Record<string, number> = {
    'one-time': 0,
    'seasonal': 0.10,
    'year-round': 0.15
};

const VISITS_PER_MONTH: Record<string, number> = {
    'weekly': 4,
    'bi-weekly': 2,
    'monthly': 1
};

export function calculateLawnCareCost(input: LawnCareInput): LawnCareResult {
    // Base cost (includes mowing)
    const baseCost = BASE_COSTS[input.lawnSize];
    let perVisitLow = baseCost.low;
    let perVisitHigh = baseCost.high;

    // Build services summary
    const servicesSummary: string[] = ['Mowing'];

    // Add service costs
    if (input.services.edging) {
        perVisitLow += SERVICE_COSTS.edging.low;
        perVisitHigh += SERVICE_COSTS.edging.high;
        servicesSummary.push('Edging & Trimming');
    }

    if (input.services.fertilization) {
        // Fertilization is typically monthly regardless of mowing frequency
        const fertPerVisit = input.frequency === 'weekly' ?
            { low: SERVICE_COSTS.fertilization.low / 4, high: SERVICE_COSTS.fertilization.high / 4 } :
            input.frequency === 'bi-weekly' ?
            { low: SERVICE_COSTS.fertilization.low / 2, high: SERVICE_COSTS.fertilization.high / 2 } :
            SERVICE_COSTS.fertilization;
        perVisitLow += fertPerVisit.low;
        perVisitHigh += fertPerVisit.high;
        servicesSummary.push('Fertilization');
    }

    if (input.services.weedControl) {
        // Weed control typically monthly
        const weedPerVisit = input.frequency === 'weekly' ?
            { low: SERVICE_COSTS.weedControl.low / 4, high: SERVICE_COSTS.weedControl.high / 4 } :
            input.frequency === 'bi-weekly' ?
            { low: SERVICE_COSTS.weedControl.low / 2, high: SERVICE_COSTS.weedControl.high / 2 } :
            SERVICE_COSTS.weedControl;
        perVisitLow += weedPerVisit.low;
        perVisitHigh += weedPerVisit.high;
        servicesSummary.push('Weed Control');
    }

    if (input.services.leafRemoval) {
        // Leaf removal is seasonal, amortized
        const leafPerVisit = input.frequency === 'weekly' ?
            { low: SERVICE_COSTS.leafRemoval.low / 4, high: SERVICE_COSTS.leafRemoval.high / 4 } :
            input.frequency === 'bi-weekly' ?
            { low: SERVICE_COSTS.leafRemoval.low / 2, high: SERVICE_COSTS.leafRemoval.high / 2 } :
            SERVICE_COSTS.leafRemoval;
        perVisitLow += leafPerVisit.low;
        perVisitHigh += leafPerVisit.high;
        servicesSummary.push('Leaf Removal (seasonal)');
    }

    // Apply terrain modifier
    const terrainMultiplier = TERRAIN_MULTIPLIERS[input.terrain];
    perVisitLow = Math.round(perVisitLow * terrainMultiplier);
    perVisitHigh = Math.round(perVisitHigh * terrainMultiplier);

    // Apply commercial modifier
    if (input.propertyType === 'commercial') {
        perVisitLow = Math.round(perVisitLow * 1.20);
        perVisitHigh = Math.round(perVisitHigh * 1.20);
    }

    // Calculate monthly cost before discount
    const visitsPerMonth = VISITS_PER_MONTH[input.frequency];
    let monthlyLowBeforeDiscount = perVisitLow * visitsPerMonth;
    let monthlyHighBeforeDiscount = perVisitHigh * visitsPerMonth;

    // Apply subscription discount
    const discount = SUBSCRIPTION_DISCOUNTS[input.subscription];
    const monthlyLow = Math.round(monthlyLowBeforeDiscount * (1 - discount));
    const monthlyHigh = Math.round(monthlyHighBeforeDiscount * (1 - discount));

    // Calculate savings
    const subscriptionSavingsLow = Math.round(monthlyLowBeforeDiscount * discount);
    const subscriptionSavingsHigh = Math.round(monthlyHighBeforeDiscount * discount);

    // Annual estimate (assuming 8-month active season for most areas)
    const activeMonths = input.subscription === 'year-round' ? 12 : 8;
    const annualLow = monthlyLow * activeMonths;
    const annualHigh = monthlyHigh * activeMonths;

    // Terrain note
    let terrainNote = 'Flat terrain allows standard pricing.';
    if (input.terrain === 'moderate') {
        terrainNote = 'Moderate slopes add 15% to account for additional time and equipment needs.';
    } else if (input.terrain === 'steep') {
        terrainNote = 'Steep or complex terrain adds 30% due to specialized equipment and safety considerations.';
    }

    // Subscription note
    let subscriptionNote = 'One-time service pricing. Consider a contract for regular savings.';
    if (input.subscription === 'seasonal') {
        subscriptionNote = 'Seasonal contract saves 10% vs. one-time pricing. Typically covers spring through fall.';
    } else if (input.subscription === 'year-round') {
        subscriptionNote = 'Year-round contract saves 15% and includes dormant-season services like leaf removal and winterization.';
    }

    return {
        monthlyLow,
        monthlyHigh,
        perVisitLow: Math.round(perVisitLow * (1 - discount)),
        perVisitHigh: Math.round(perVisitHigh * (1 - discount)),
        annualLow,
        annualHigh,
        subscriptionSavingsLow,
        subscriptionSavingsHigh,
        visitsPerMonth,
        servicesSummary,
        terrainNote,
        subscriptionNote
    };
}
