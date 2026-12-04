import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRScenesClusterEnhancedAddSceneResponseParams extends ObjectiveC.NSObject{
    status: Foundation.NSNumber
    groupId: Foundation.NSNumber
    sceneId: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}