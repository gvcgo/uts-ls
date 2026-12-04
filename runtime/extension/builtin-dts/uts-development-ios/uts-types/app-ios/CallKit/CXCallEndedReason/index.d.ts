/**
 * The reason that a call ended.
 */
export enum CXCallEndedReason{
    failed,
    remoteEnded,
    unanswered,
    answeredElsewhere,
    declinedElsewhere,
}