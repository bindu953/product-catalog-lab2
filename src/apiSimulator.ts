//e-commerce dashboard that fetches data from various APIs, including a product catalog, user reviews, and a sales report.

//Product Interface
interface Product {
    id: number,
    name: string,
    price: number,
    reviews: string[]
}

// ProductWithReviews interface containing reviews
// interface ProductWithReviews extends Product {
//     reviews: string[];
// }

//SalesReport interface contaning SalesReport
interface SalesReport {
    totalSales: number,
    unitsSold: number,
    averagePrice: number

}

//Mock ProductsList with reviews
const productsList: Product[] = [
    {
        id: 1,
        name: "Laptop",
        price: 1500,
        reviews: ["Good Product", "Nice Display Screen"]
    },
    {
        id: 2,
        name: "HeadPhones",
        price: 80,
        reviews: ["Great Sound", "Excellent price"]
    }
]

// Mock sales report
const salesReport: SalesReport = {
    totalSales: 15800,
    unitsSold: 20,
    averagePrice: 790
};



// fetchProductInformation (Get Product information)
export const fetchProductCatalog = (): Promise<Product[]> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve(productsList);
            } else {
                reject(new Error("Failed to fetch product catalog"));
            }
        }, 1000);
    });
};

// fetchProductReviews(productId: number): Simulates fetching reviews for a product.

// Resolve the Promise with an array of reviews after a 1.5-second delay.
// Reject the Promise randomly with an error message, e.g., "Failed to fetch reviews for product ID ${productId}".
// fetchSalesReport(): Simulates fetching a sales report with totalSales, unitsSold, and averagePrice.

// Resolve the Promise with a mock sales report after a 1-second delay.
// Reject randomly with an error message, e.g., "Failed to fetch sales report".

export const fetchProductReviews = (productId: number): Promise<string[]> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                const product = productsList.find(
                    product => product.id === productId)
                if (product) {
                    resolve(product.reviews);
                } else {
                    reject(new Error(
                        `Product ID ${productId} not found`
                    ));
                }
            } else {
                reject(new Error(`Failed to fetch reviews for product ID ${productId}`))
            }
        }, 1500);
    });
};

export const fetchSalesReport = (): Promise<SalesReport> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
           // if (Math.random() < 0.8) {
                resolve(salesReport)
            //} else {
               // reject(new Error("Failed to fetch sales report"))
            //}
        }, 1500);
    });
};

