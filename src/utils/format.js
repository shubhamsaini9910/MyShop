export const money = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(value || 0));
export const imageOf = (product) => product?.imageUrls?.[0] || product?.imageUrl || "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800";
