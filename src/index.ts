// Import API simulation functions
import {
    fetchProductCatalog,
    fetchProductReviews,
    fetchSalesReport
} from "./apiSimulator.js";

// Import custom error classes
import { NetworkError, DataError } from "./customErrors.js"

const productId = 2

console.log("Loading Product Catalog, Reviews and Sales Report...")

//Consuming the Promises
//chaining the promises
//Fetch Product Catalog
fetchProductCatalog()
    .then((products) => {
        console.log("\nSuccessfully Fetched Product Catalog")
        console.log("Products Catalog:", products)
         // Fetch Product Reviews
        return fetchProductReviews(productId)
    })
    .then((reviews) => {
        console.log("\nSuccessfully fetched the reviews of Product")
        console.log("Prodcut Reviews: ", reviews)
         // Fetch sales report
        return fetchSalesReport()
    })
    // Display sales report
    .then((salesreports) => {
        console.log("\nSuccessfully fetched the Sales Report")
        console.log("Sales Report: ", salesreports)
    })
    // handle the errors
    .catch((error) => {
        handleError(error)
    })
    // Execute regardless of success or failure
    .finally(() => {
        console.log("\nAll API Calls are Complete!")
        console.log("Fetching the Product Catalog is completed!")

    })


//Function to handle the errors
function handleError(error: unknown): void {

    if (error instanceof NetworkError) {
        console.error("\nNetwork Error:", error.message)
    }
    else if (error instanceof DataError) {
        console.error("\nData Error:", error.message)
    }
    else if (error instanceof Error) {
        console.error("\nUnexpected Error:", error.message)
    }
    else {
        console.error("\nUnknown Error:", error)
    }

}
