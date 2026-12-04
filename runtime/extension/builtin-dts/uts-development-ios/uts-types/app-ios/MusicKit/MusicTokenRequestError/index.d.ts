/**
 * An error that the token provider or music requests can throw
 
upon requesting any token necessary for accessing Apple Music API.
 */
export enum MusicTokenRequestError{
    unknown,
    permissionDenied,
    userTokenRevoked,
    userNotSignedIn,
    privacyAcknowledgementRequired,
    developerTokenRequestFailed,
    userTokenRequestFailed,
}