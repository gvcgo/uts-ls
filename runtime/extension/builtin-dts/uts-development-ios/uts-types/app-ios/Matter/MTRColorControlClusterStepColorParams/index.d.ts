import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRColorControlClusterStepColorParams extends ObjectiveC.NSObject{
    stepX: Foundation.NSNumber
    stepY: Foundation.NSNumber
    transitionTime: Foundation.NSNumber
    optionsMask: Foundation.NSNumber
    optionsOverride: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}