import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRApplicationLauncherClusterLauncherResponseParams extends ObjectiveC.NSObject{
    status: Foundation.NSNumber
    data: Foundation.Data
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}