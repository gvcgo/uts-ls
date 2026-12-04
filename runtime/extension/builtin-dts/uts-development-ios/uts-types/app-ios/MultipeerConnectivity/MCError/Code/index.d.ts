export namespace MCError{
    /**
     * Error codes found in 
 error domain 
 objects returned by methods in the Multipeer Connectivity framework.
     */
    export enum Code{
        unknown,
        notConnected,
        invalidParameter,
        unsupported,
        timedOut,
        cancelled,
        unavailable,
    }
}