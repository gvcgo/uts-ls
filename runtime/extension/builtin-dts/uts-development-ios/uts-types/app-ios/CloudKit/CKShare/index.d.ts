export * from "./SystemFieldKey"
export * from "./Participant"
export * from "./ParticipantType"
export * from "./ParticipantRole"
export * from "./ParticipantPermission"
export * from "./ParticipantAcceptanceStatus"
export * from "./Metadata"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

/**
 * A specialized record type that manages a collection of shared records.
 */
export class CKShare extends CloudKit.CKRecord{
    /**
     * Creates a new share for the specified record zone.
     * @paramLabel rootRecord
     */
    constructor(rootRecord: CloudKit.CKRecord);
    /**
     * Creates a new share for the specified record zone.
     * @paramLabel rootRecord
     * @paramLabel shareID
     */
    constructor(rootRecord: CloudKit.CKRecord, shareID: CloudKit.CKRecord.ID);
    /**
     * Creates a new share for the specified record zone.
     * @paramLabel recordZoneID
     */
    constructor(recordZoneID: CloudKit.CKRecordZone.ID);
    /**
     * Creates a new share for the specified record zone.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The permission for anyone with access to the share’s URL.
     */
    publicPermission: CloudKit.CKShare.ParticipantPermission
    /**
     * The URL for inviting participants to the share.
     */
    url: Foundation.URL
    /**
     * An array that contains the share’s participants.
     */
    participants: CloudKit.CKShare.Participant[]
    /**
     * The participant that represents the share’s owner.
     */
    owner: CloudKit.CKShare.Participant
    /**
     * The participant that represents the current user.
     */
    currentUserParticipant: CloudKit.CKShare.Participant
    /**
     * Adds a participant to the share.
     * @paramLabel _
     */
    addParticipant(param1: CloudKit.CKShare.Participant): void;
    /**
     * Removes a participant from the share.
     * @paramLabel _
     */
    removeParticipant(param1: CloudKit.CKShare.Participant): void;
}