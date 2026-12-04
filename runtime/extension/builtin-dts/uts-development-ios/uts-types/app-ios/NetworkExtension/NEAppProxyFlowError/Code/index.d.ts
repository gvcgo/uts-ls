export namespace NEAppProxyFlowError{
    export enum Code{
        notConnected,
        peerReset,
        hostUnreachable,
        invalidArgument,
        aborted,
        refused,
        timedOut,
        internal,
        datagramTooLarge,
        readAlreadyPending,
    }
}