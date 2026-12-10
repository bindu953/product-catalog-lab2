// Import API simulation functions
import {
    fetchProductCatalog,
    fetchProductReviews,
    fetchSalesReport
} from "./apiSimulator.js";


const productId = 2
//Consume the Promise
//chaining the promises
fetchProductCatalog()
    .then((products) => {
        console.log("Successfully Fetched Product Catalog")
        console.log("Products Catalog:", products)
        return fetchProductReviews(productId)
    })
    .then((reviews) => {
        console.log("Successfully fetched the reviews of Product: HeadPhones")
        console.log("Prodcus Reviews: ", reviews)
        return fetchSalesReport()
    })
    .then((salesreports) => {
        console.log("Successfully fetched the Sales Report")
        console.log("Sales Report: ", salesreports)
    })
    .catch((error) => {
        console.error("Error Occurred: ", error.message)
    })
    .finally(() => {
        console.log("Fetching the Product Catalog is completed!")

    })
