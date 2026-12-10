interface Product {
    id: number;
    name: string;
    price: number;
    reviews: string[];
}
interface SalesReport {
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}
export declare const fetchProductCatalog: () => Promise<Product[]>;
export declare const fetchProductReviews: (productId: number) => Promise<string[]>;
export declare const fetchSalesReport: () => Promise<SalesReport>;
export {};
//# sourceMappingURL=apiSimulator.d.ts.map