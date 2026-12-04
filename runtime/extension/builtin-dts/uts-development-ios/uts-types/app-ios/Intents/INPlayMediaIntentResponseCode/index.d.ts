export enum INPlayMediaIntentResponseCode{
    unspecified,
    ready,
    continueInApp,
    inProgress,
    success,
    handleInApp,
    failure,
    failureRequiringAppLaunch,
    failureUnknownMediaType,
    failureNoUnplayedContent,
    failureRestrictedContent,
    failureMaxStreamLimitReached,
}