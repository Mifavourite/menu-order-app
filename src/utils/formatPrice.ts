export const formatPrice = (price: number | string | null | undefined): string => {
    const n = typeof price === 'string' ? parseFloat(price) : Number(price);
    if (Number.isFinite(n)) {
        return `$${n.toFixed(2)}`;
    }
    return '$0.00';
};

export default formatPrice;