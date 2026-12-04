export enum INSearchForAccountsIntentResponseCode{
    unspecified,
    ready,
    inProgress,
    success,
    failure,
    failureRequiringAppLaunch,
    failureCredentialsUnverified,
    failureAccountNotFound,
    failureTermsAndConditionsAcceptanceRequired,
    failureNotEligible,
}