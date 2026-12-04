export enum INListRideOptionsIntentResponseCode{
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
    failurePreviousRideNeedsFeedback,
}