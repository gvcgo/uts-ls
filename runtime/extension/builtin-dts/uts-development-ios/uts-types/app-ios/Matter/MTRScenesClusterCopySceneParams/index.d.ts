import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRScenesClusterCopySceneParams extends ObjectiveC.NSObject{
    mode: Foundation.NSNumber
    groupIdFrom: Foundation.NSNumber
    sceneIdFrom: Foundation.NSNumber
    groupIdTo: Foundation.NSNumber
    sceneIdTo: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}