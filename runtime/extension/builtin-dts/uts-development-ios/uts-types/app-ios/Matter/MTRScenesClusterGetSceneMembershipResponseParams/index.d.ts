import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRScenesClusterGetSceneMembershipResponseParams extends ObjectiveC.NSObject{
    status: Foundation.NSNumber
    capacity: Foundation.NSNumber
    groupId: Foundation.NSNumber
    sceneList: any[]
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}