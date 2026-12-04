import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRGroupsClusterGetGroupMembershipResponseParams extends ObjectiveC.NSObject{
    capacity: Foundation.NSNumber
    groupList: any[]
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}