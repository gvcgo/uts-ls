import * as ObjectiveC from 'ObjectiveC';
import * as CloudKit from 'CloudKit';

/**
 * An object that controls participant access and permission options.
 */
export class CKAllowedSharingOptions extends ObjectiveC.NSObject{
    /**
     * Creates and initializes an allowed sharing options object.
     * @paramLabel allowedParticipantPermissionOptions
     * @paramLabel allowedParticipantAccessOptions
     */
    constructor(allowedParticipantPermissionOptions: CloudKit.CKSharingParticipantPermissionOption, allowedParticipantAccessOptions: CloudKit.CKSharingParticipantAccessOption);
    /**
     * The permission option the system uses to control whether a user can grant read-only or write access.
     */
    allowedParticipantPermissionOptions: CloudKit.CKSharingParticipantPermissionOption
    /**
     * The permission option the system uses to control whether a user can share publicly or privately.
     */
    allowedParticipantAccessOptions: CloudKit.CKSharingParticipantAccessOption
    /**
     * An object set to the most permissive sharing options.
     */
    static standard: CloudKit.CKAllowedSharingOptions
    /**
     * Creates and initializes an allowed sharing options object.
     */
    constructor();
}