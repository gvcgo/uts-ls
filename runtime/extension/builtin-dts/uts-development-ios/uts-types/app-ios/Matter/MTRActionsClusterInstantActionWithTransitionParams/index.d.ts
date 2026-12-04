import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRActionsClusterInstantActionWithTransitionParams extends ObjectiveC.NSObject{
    actionID: Foundation.NSNumber
    invokeID: Foundation.NSNumber
    transitionTime: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}