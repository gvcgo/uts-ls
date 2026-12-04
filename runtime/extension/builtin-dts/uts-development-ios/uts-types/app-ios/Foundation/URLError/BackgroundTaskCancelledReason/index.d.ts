export namespace URLError{
    /**
     * An enumeration of reasons used to explain the cancellation of a background task.
     */
    export enum BackgroundTaskCancelledReason{
        userForceQuitApplication,
        backgroundUpdatesDisabled,
        insufficientSystemResources,
    }
}