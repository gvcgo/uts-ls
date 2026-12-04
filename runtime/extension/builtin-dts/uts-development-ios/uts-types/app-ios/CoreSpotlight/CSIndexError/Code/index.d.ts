export namespace CSIndexError{
    /**
     * Error codes that describe indexing-specific errors.
     */
    export enum Code{
        unknownError,
        indexUnavailableError,
        invalidItemError,
        invalidClientStateError,
        remoteConnectionError,
        quotaExceeded,
        indexingUnsupported,
    }
}