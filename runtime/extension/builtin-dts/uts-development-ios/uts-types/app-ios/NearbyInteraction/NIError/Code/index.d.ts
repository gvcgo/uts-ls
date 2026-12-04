export namespace NIError{
    /**
     * Codes that identify errors in Nearby Interaction.
     */
    export enum Code{
        unsupportedPlatform,
        invalidConfiguration,
        sessionFailed,
        resourceUsageTimeout,
        activeSessionsLimitExceeded,
        userDidNotAllow,
        invalidARConfiguration,
        accessoryPeerDeviceUnavailable,
    }
}