/**
 * The participant's scheduled status.
 */
export enum EKParticipantScheduleStatus{
    none,
    pending,
    sent,
    delivered,
    recipientNotRecognized,
    noPrivileges,
    deliveryFailed,
    cannotDeliver,
    recipientNotAllowed,
}