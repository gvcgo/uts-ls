import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRFaultInjectionClusterFailRandomlyAtFaultParams extends ObjectiveC.NSObject{
    type: Foundation.NSNumber
    id: Foundation.NSNumber
    percentage: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}