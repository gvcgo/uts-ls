export namespace CLSError{
    /**
     * Error codes that ClassKit issues.
     */
    export enum Code{
        none,
        classKitUnavailable,
        invalidArgument,
        invalidModification,
        authorizationDenied,
        databaseInaccessible,
        limits,
        invalidCreate,
        invalidUpdate,
        partialFailure,
        invalidAccountCredentials,
    }
}