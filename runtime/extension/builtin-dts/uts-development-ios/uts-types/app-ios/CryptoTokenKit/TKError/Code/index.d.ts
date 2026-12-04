export namespace TKError{
    /**
     * Error codes from CryptoTokenKit.
     */
    export enum Code{
        notImplemented,
        communicationError,
        corruptedData,
        canceledByUser,
        authenticationFailed,
        objectNotFound,
        tokenNotFound,
        badParameter,
        authenticationNeeded,
    }
}