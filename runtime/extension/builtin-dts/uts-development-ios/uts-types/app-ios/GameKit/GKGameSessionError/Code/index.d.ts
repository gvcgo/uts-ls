export namespace GKGameSessionError{
    /**
     * Error codes for the 
 domain.
     */
    export enum Code{
        unknown,
        notAuthenticated,
        sessionConflict,
        sessionNotShared,
        connectionCancelledByUser,
        connectionFailed,
        sessionHasMaxConnectedPlayers,
        sendDataNotConnected,
        sendDataNoRecipients,
        sendDataNotReachable,
        sendRateLimitReached,
        badContainer,
        cloudQuotaExceeded,
        networkFailure,
        cloudDriveDisabled,
        invalidSession,
    }
}