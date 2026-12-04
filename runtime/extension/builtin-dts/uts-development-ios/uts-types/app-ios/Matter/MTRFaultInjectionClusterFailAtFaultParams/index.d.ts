import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRFaultInjectionClusterFailAtFaultParams extends ObjectiveC.NSObject{
    type: Foundation.NSNumber
    id: Foundation.NSNumber
    numCallsToSkip: Foundation.NSNumber
    numCallsToFail: Foundation.NSNumber
    takeMutex: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}