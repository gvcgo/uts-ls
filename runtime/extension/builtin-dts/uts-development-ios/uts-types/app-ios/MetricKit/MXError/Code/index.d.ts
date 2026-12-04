export namespace MXError{
    /**
     * Error codes for error values from app metrics.
     */
    export enum Code{
        launchTaskInvalidID,
        launchTaskMaxCount,
        launchTaskPastDeadline,
        launchTaskDuplicated,
        launchTaskUnknown,
        launchTaskInternalFailure,
    }
}