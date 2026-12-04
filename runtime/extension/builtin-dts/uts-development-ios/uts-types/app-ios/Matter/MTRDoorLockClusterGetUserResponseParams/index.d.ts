import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRDoorLockClusterGetUserResponseParams extends ObjectiveC.NSObject{
    userIndex: Foundation.NSNumber
    userName: Swift.String
    userUniqueId: Foundation.NSNumber
    userStatus: Foundation.NSNumber
    userType: Foundation.NSNumber
    credentialRule: Foundation.NSNumber
    credentials: any[]
    creatorFabricIndex: Foundation.NSNumber
    lastModifiedFabricIndex: Foundation.NSNumber
    nextUserIndex: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}