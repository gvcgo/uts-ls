import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRScenesClusterRecallSceneParams extends ObjectiveC.NSObject{
    groupId: Foundation.NSNumber
    sceneId: Foundation.NSNumber
    transitionTime: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}