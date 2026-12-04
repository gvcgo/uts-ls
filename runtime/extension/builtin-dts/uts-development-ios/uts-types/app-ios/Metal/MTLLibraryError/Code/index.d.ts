export namespace MTLLibraryError{
    /**
     * Error codes returned by Metal for library errors.
     */
    export enum Code{
        unsupported,
        internal,
        compileFailure,
        compileWarning,
        functionNotFound,
        fileNotFound,
    }
}