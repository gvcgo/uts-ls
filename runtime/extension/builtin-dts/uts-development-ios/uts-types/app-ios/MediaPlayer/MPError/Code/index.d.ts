export namespace MPError{
    /**
     * Error codes for framework operations.
     */
    export enum Code{
        unknown,
        permissionDenied,
        cloudServiceCapabilityMissing,
        networkConnectionFailed,
        notFound,
        notSupported,
        cancelled,
        requestTimedOut,
    }
}