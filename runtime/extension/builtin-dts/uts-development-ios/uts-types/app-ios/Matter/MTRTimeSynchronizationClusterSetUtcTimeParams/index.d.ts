import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRTimeSynchronizationClusterSetUtcTimeParams extends ObjectiveC.NSObject{
    utcTime: Foundation.NSNumber
    granularity: Foundation.NSNumber
    timeSource: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}