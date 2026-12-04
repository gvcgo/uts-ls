export namespace LPError{
    /**
     * Possible error values that can be returned from LinkPresentation APIs.
     */
    export enum Code{
        unknown,
        metadataFetchFailed,
        metadataFetchCancelled,
        metadataFetchTimedOut,
    }
}