/**
 * Reasons that the framework deletes samples.
 */
export enum SRDeletionReason{
    userInitiated,
    lowDiskSpace,
    ageLimit,
    noInterestedClients,
    systemInitiated,
}