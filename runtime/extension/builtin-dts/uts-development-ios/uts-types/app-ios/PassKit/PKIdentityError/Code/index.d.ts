export namespace PKIdentityError{
    /**
     * Error codes for identity operations.
     */
    export enum Code{
        unknown,
        notSupported,
        cancelled,
        networkUnavailable,
        noElementsRequested,
        requestAlreadyInProgress,
        invalidNonce,
        invalidElement,
    }
}