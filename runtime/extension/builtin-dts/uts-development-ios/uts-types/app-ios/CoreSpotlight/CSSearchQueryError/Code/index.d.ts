export namespace CSSearchQueryError{
    /**
     * Error codes that describe reasons a query might fail.
     */
    export enum Code{
        unknown,
        indexUnreachable,
        invalidQuery,
        cancelled,
    }
}