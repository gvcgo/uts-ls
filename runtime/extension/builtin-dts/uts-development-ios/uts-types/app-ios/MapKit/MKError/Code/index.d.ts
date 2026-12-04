export namespace MKError{
    /**
     * Error constants for the MapKit framework.
     */
    export enum Code{
        unknown,
        serverFailure,
        loadingThrottled,
        placemarkNotFound,
        directionsNotFound,
        decodingFailed,
    }
}