export namespace CXErrorCodeIncomingCallError{
    /**
     * Codes for errors that occur during incoming calls.
     */
    export enum Code{
        unknown,
        unentitled,
        callUUIDAlreadyExists,
        filteredByDoNotDisturb,
        filteredByBlockList,
    }
}