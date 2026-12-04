export namespace MTLBinaryArchiveError{
    /**
     * Error codes when creating binary archives of compiled shader code.
     */
    export enum Code{
        none,
        invalidFile,
        unexpectedElement,
        compilationFailure,
        internalError,
    }
}