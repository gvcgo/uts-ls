import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRScenesClusterCopySceneResponseParams extends ObjectiveC.NSObject{
    status: Foundation.NSNumber
    groupIdFrom: Foundation.NSNumber
    sceneIdFrom: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}