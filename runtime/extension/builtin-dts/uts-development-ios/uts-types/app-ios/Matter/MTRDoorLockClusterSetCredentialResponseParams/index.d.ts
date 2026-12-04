import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRDoorLockClusterSetCredentialResponseParams extends ObjectiveC.NSObject{
    status: Foundation.NSNumber
    userIndex: Foundation.NSNumber
    nextCredentialIndex: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}