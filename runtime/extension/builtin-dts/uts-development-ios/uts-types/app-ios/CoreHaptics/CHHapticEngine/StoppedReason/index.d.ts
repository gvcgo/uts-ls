export namespace CHHapticEngine{
    /**
     * The enumeration of reasons the haptic engine stopped running.
     */
    export enum StoppedReason{
        audioSessionInterrupt,
        applicationSuspended,
        idleTimeout,
        notifyWhenFinished,
        engineDestroyed,
        gameControllerDisconnect,
        systemError,
    }
}