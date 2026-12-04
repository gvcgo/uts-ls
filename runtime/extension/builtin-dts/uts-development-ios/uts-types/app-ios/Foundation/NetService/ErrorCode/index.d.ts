export namespace NetService{
    /**
     * These constants identify errors that can occur when accessing net services.
     */
    export enum ErrorCode{
        unknownError,
        collisionError,
        notFoundError,
        activityInProgress,
        badArgumentError,
        cancelledError,
        invalidError,
        timeoutError,
        missingRequiredConfigurationError,
    }
}