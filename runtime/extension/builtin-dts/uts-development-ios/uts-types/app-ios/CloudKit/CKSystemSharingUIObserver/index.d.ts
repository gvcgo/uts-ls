import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An object the system uses to monitor changes in sharing.
 */
export class CKSystemSharingUIObserver extends ObjectiveC.NSObject{
    /**
     * Creates and initializes an observer using the provided container.
     * @paramLabel container
     */
    constructor(container: CloudKit.CKContainer);
    /**
     * A callback block the system invokes after the success or failure of a system sharing UI save.
     */
    systemSharingUIDidSaveShareBlock: (param0: [CloudKit.CKRecord.ID, Swift.Result<CloudKit.CKShare, Error>])=> void
    /**
     * A callback block the system invokes after the success or failure of a system sharing UI delete.
     */
    systemSharingUIDidStopSharingBlock: (param0: [CloudKit.CKRecord.ID, Swift.Result<void, Error>])=> void
}