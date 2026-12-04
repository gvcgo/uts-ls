import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Matter from 'Matter';

export class MTRDoorLockClusterGetCredentialStatusParams extends ObjectiveC.NSObject{
    credential: Matter.MTRDoorLockClusterDlCredential
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}