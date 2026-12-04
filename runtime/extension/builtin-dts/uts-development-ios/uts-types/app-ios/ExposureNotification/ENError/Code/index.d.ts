export namespace ENError{
    /**
     * Error codes that the exposure notification framework issues.
     */
    export enum Code{
        unknown,
        badParameter,
        notEntitled,
        notAuthorized,
        unsupported,
        invalidated,
        bluetoothOff,
        insufficientStorage,
        notEnabled,
        apiMisuse,
        internal,
        insufficientMemory,
        rateLimited,
        restricted,
        badFormat,
        dataInaccessible,
        travelStatusNotAvailable,
    }
}