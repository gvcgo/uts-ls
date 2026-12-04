import * as ObjectiveC from 'ObjectiveC';
import * as CloudKit from 'CloudKit';
import * as Swift from 'Swift';

export namespace CKShare{
    /**
     * An object that describes a shared record’s metadata.
     */
    export class Metadata extends ObjectiveC.NSObject{
        /**
         * The ID of the share’s container.
         */
        containerIdentifier: Swift.String
        /**
         * The share that owns the metadata.
         */
        share: CloudKit.CKShare
        /**
         * The record ID of the shared hierarchy’s root record. 
         */
        hierarchicalRootRecordID: CloudKit.CKRecord.ID
        /**
         * The share’s participant role for the user who retrieves the metadata.
         */
        participantRole: CloudKit.CKShare.ParticipantRole
        /**
         * The share’s participation status for the user who retrieves the metadata.
         */
        participantStatus: CloudKit.CKShare.ParticipantAcceptanceStatus
        /**
         * The share’s permissions for the user who retrieves the metadata.
         */
        participantPermission: CloudKit.CKShare.ParticipantPermission
        /**
         * The identity of the share’s owner.
         */
        ownerIdentity: CloudKit.CKUserIdentity
        /**
         * The share’s root record.
         */
        rootRecord: CloudKit.CKRecord
        /**
         * The share’s participation type for the user who retrieves the metadata.
         */
        participantType: CloudKit.CKShare.ParticipantType
        /**
         * The record ID of the share’s root record. 
         */
        rootRecordID: CloudKit.CKRecord.ID
        constructor();
    }
}