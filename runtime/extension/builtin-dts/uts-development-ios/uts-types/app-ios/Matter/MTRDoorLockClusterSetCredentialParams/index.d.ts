import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRDoorLockClusterSetCredentialParams extends ObjectiveC.NSObject{
    operationType: Foundation.NSNumber
    credential: Matter.MTRDoorLockClusterDlCredential
    credentialData: Foundation.Data
    userIndex: Foundation.NSNumber
    userStatus: Foundation.NSNumber
    userType: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}