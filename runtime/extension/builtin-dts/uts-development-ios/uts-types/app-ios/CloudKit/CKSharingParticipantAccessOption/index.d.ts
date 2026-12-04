import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An object that controls participant access options.
 */
export class CKSharingParticipantAccessOption{
    /**
     * Creates and initializes a participant access option object.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The permission option the system uses to control whether a user can share publicly.
     */
    static anyoneWithLink: CloudKit.CKSharingParticipantAccessOption
    /**
     * The permission option the system uses to control whether a user can share privately.
     */
    static specifiedRecipientsOnly: CloudKit.CKSharingParticipantAccessOption
    /**
     * The permission option the system uses to control whether a user can share publicly or privately.
     */
    static any: CloudKit.CKSharingParticipantAccessOption
}