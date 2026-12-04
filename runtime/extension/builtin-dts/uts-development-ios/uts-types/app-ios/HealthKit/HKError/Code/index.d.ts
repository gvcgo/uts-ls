export namespace HKError{
    /**
     * Error codes returned by HealthKit.
     */
    export enum Code{
        noError,
        errorHealthDataUnavailable,
        errorHealthDataRestricted,
        errorInvalidArgument,
        errorAuthorizationDenied,
        errorAuthorizationNotDetermined,
        errorDatabaseInaccessible,
        errorUserCanceled,
        errorAnotherWorkoutSessionStarted,
        errorUserExitedWorkoutSession,
        errorRequiredAuthorizationDenied,
        errorNoData,
    }
}