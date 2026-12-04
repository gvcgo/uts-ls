import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRGroupsClusterViewGroupResponseParams extends ObjectiveC.NSObject{
    status: Foundation.NSNumber
    groupId: Foundation.NSNumber
    groupName: Swift.String
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}