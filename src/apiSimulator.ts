// Fetching product catalog, user reviews, and a sales report.

// Import custom error classes
import { NetworkError, DataError } from "./customErrors.js"

//Product Interface
interface Product {
    id: number,
    name: string,
    price: number
}

// Product Reviews Interface
interface ProductWithReviews {
    productId: number,
    reviews: string[]
}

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
        price: 1500        
    },
    {
        id: 2,
        name: "HeadPhones",
        price: 80
    }
]

// Mock product reviews
const productReviewsList: ProductWithReviews[] = [
    {
        productId: 1,
        reviews: ["Good Product", "Nice Display Screen"]
    },
    {
        productId: 2,
        reviews: ["Great Sound", "Excellent price"]
    }
]

// Mock sales report
const salesReport: SalesReport = {
    totalSales: 15800,
    unitsSold: 20,
    averagePrice: 790
};



// fetchProductInformation (Get Product List)
export const fetchProductCatalog = (): Promise<Product[]> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve(productsList);
            } else {
                reject(new NetworkError("Failed to fetch product catalog"));
            }
        }, 1000);
    });
};

//fetch the reviews using fetchProductReviews(productId)
export const fetchProductReviews = (productId: number): Promise<string[]> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                const productReview = productReviewsList.find(
                    product => product.productId === productId
                )
                if (productReview) {
                    resolve(productReview.reviews);
                } else {
                    reject(new DataError(
                        `\nProduct ID ${productId} not found`
                    ));
                }
            } else {
                reject(new NetworkError(`Failed to fetch reviews for product ID ${productId}`))
            }
        }, 1500);
    });
};

//retrieve the sales report using fetchSalesReport()
export const fetchSalesReport = (): Promise<SalesReport> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve(salesReport)
            } else {
                reject(new NetworkError("Failed to fetch sales report"))
            }
        }, 1000);
    });
};

