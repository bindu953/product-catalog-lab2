// Custom error class for network-related issues
export class NetworkError extends Error {
    constructor(message) {
        super(message);
        this.name = "NetworkError";
    }
}
// Custom error class for data-related issues
export class DataError extends Error {
    constructor(message) {
        super(message);
        this.name = "DataError";
    }
}
//# sourceMappingURL=customErrors.js.map