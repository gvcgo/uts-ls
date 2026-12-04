import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Matter from 'Matter';

export class MTRApplicationLauncherClusterHideAppParams extends ObjectiveC.NSObject{
    application: Matter.MTRApplicationLauncherClusterApplication
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}