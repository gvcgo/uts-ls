import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRDoorLockClusterGetCredentialStatusResponseParams extends ObjectiveC.NSObject{
    credentialExists: Foundation.NSNumber
    userIndex: Foundation.NSNumber
    creatorFabricIndex: Foundation.NSNumber
    lastModifiedFabricIndex: Foundation.NSNumber
    nextCredentialIndex: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}