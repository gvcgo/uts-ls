export enum INRequestRideIntentResponseCode{
    unspecified,
    ready,
    inProgress,
    success,
    failure,
    failureRequiringAppLaunch,
    failureRequiringAppLaunchMustVerifyCredentials,
    failureRequiringAppLaunchNoServiceInArea,
    failureRequiringAppLaunchServiceTemporarilyUnavailable,
    failureRequiringAppLaunchPreviousRideNeedsCompletion,
    failureRequiringAppLaunchRideScheduledTooFar,
}