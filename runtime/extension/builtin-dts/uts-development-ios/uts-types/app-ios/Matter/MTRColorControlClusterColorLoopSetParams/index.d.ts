import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRColorControlClusterColorLoopSetParams extends ObjectiveC.NSObject{
    updateFlags: Foundation.NSNumber
    action: Foundation.NSNumber
    direction: Foundation.NSNumber
    time: Foundation.NSNumber
    startHue: Foundation.NSNumber
    optionsMask: Foundation.NSNumber
    optionsOverride: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}