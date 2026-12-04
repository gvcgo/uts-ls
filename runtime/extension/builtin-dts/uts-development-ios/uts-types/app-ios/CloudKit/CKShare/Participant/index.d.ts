import * as ObjectiveC from 'ObjectiveC';
import * as CloudKit from 'CloudKit';

export namespace CKShare{
    /**
     * An object that describes a user’s participation in a share.
     */
    export class Participant extends ObjectiveC.NSObject{
        /**
         * The identity of the participant.
         */
        userIdentity: CloudKit.CKUserIdentity
        /**
         * The participant’s role for the share.
         */
        role: CloudKit.CKShare.ParticipantRole
        /**
         * The participant type.
         */
        type: CloudKit.CKShare.ParticipantType
        /**
         * The current state of the user’s acceptance of the share.
         */
        acceptanceStatus: CloudKit.CKShare.ParticipantAcceptanceStatus
        /**
         * The participant’s permission level for the share.
         */
        permission: CloudKit.CKShare.ParticipantPermission
    }
}