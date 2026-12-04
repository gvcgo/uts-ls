export namespace WCError{
    /**
     * Constants for errors during a session.
     */
    export enum Code{
        genericError,
        sessionNotSupported,
        sessionMissingDelegate,
        sessionNotActivated,
        deviceNotPaired,
        watchAppNotInstalled,
        notReachable,
        invalidParameter,
        payloadTooLarge,
        payloadUnsupportedTypes,
        messageReplyFailed,
        messageReplyTimedOut,
        fileAccessDenied,
        deliveryFailed,
        insufficientSpace,
        sessionInactive,
        transferTimedOut,
        companionAppNotInstalled,
        watchOnlyApp,
    }
}