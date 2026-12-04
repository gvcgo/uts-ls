export namespace ASAuthorizationError{
    /**
     * Codes that authorization errors can have.
     */
    export enum Code{
        unknown,
        canceled,
        invalidResponse,
        notHandled,
        failed,
        notInteractive,
    }
}