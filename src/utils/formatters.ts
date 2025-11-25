export const parseCurrency = (value: string): number => {
    return Number(value.replace(/[^0-9.-]+/g, ''));
};

export const parseYears = (value: string): number => {
    // Format: "25y 9m" or "5y"
    const parts = value.split(' ');
    let totalYears = 0;

    for (const part of parts) {
        if (part.includes('y')) {
            totalYears += parseInt(part);
        } else if (part.includes('m')) {
            totalYears += parseInt(part) / 12;
        }
    }
    return totalYears;
};

export const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(value);
};
