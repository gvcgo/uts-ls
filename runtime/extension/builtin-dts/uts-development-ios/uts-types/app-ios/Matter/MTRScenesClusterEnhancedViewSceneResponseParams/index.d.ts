import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRScenesClusterEnhancedViewSceneResponseParams extends ObjectiveC.NSObject{
    status: Foundation.NSNumber
    groupId: Foundation.NSNumber
    sceneId: Foundation.NSNumber
    transitionTime: Foundation.NSNumber
    sceneName: Swift.String
    extensionFieldSets: any[]
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}