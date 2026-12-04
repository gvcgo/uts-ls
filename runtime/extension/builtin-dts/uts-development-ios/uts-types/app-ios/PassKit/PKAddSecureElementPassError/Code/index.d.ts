export namespace PKAddSecureElementPassError{
    /**
     * Error codes for problems that occur when you add a secure element passes.
     */
    export enum Code{
        unknownError,
        userCanceledError,
        unavailableError,
        invalidConfigurationError,
        deviceNotSupportedError,
        deviceNotReadyError,
        osVersionNotSupportedError,
    }
}