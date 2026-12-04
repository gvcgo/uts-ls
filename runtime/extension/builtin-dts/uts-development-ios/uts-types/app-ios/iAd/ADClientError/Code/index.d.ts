export namespace ADClientError{
    /**
     * The error codes that are passed from the attribution response to the completion handler. 
     */
    export enum Code{
        unknown,
        trackingRestrictedOrDenied,
        missingData,
        corruptResponse,
        requestClientError,
        requestServerError,
        requestNetworkError,
        unsupportedPlatform,
    }
}