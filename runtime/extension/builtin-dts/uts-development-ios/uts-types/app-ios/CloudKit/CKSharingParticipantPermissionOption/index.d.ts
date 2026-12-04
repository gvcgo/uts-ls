import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An object that controls participant permission options.
 */
export class CKSharingParticipantPermissionOption{
    /**
     * Creates and initializes a participant permission option object.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The permission option the system uses to control whether a user can grant read-only access.
     */
    static readOnly: CloudKit.CKSharingParticipantPermissionOption
    /**
     * The permission option the system uses to control whether a user can grant write access.
     */
    static readWrite: CloudKit.CKSharingParticipantPermissionOption
    /**
     * The permission option the system uses to control whether a user can grant read-only or write access.
     */
    static any: CloudKit.CKSharingParticipantPermissionOption
}