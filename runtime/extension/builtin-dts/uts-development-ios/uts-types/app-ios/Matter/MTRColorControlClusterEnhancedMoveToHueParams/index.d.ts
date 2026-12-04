import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRColorControlClusterEnhancedMoveToHueParams extends ObjectiveC.NSObject{
    enhancedHue: Foundation.NSNumber
    direction: Foundation.NSNumber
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