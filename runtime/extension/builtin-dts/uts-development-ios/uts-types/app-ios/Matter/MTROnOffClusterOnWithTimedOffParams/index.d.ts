import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTROnOffClusterOnWithTimedOffParams extends ObjectiveC.NSObject{
    onOffControl: Foundation.NSNumber
    onTime: Foundation.NSNumber
    offWaitTime: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}