import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Matter from 'Matter';

export class MTRApplicationLauncherClusterLaunchAppParams extends ObjectiveC.NSObject{
    application: Matter.MTRApplicationLauncherClusterApplication
    data: Foundation.Data
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}