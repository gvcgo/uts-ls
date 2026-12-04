export namespace DeviceActivityCenter{
    /**
     * Errors that may occur when starting to monitor an activity.
     */
    export enum MonitoringError{
        excessiveActivities,
        intervalTooLong,
        intervalTooShort,
        invalidDateComponents,
        unauthorized,
    }
}