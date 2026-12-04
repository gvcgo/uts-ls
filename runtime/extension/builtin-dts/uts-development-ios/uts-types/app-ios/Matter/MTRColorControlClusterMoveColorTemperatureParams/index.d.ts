import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRColorControlClusterMoveColorTemperatureParams extends ObjectiveC.NSObject{
    moveMode: Foundation.NSNumber
    rate: Foundation.NSNumber
    colorTemperatureMinimumMireds: Foundation.NSNumber
    colorTemperatureMaximumMireds: Foundation.NSNumber
    optionsMask: Foundation.NSNumber
    optionsOverride: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}