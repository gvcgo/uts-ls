import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Matter from 'Matter';

export class MTRContentLauncherClusterLaunchContentParams extends ObjectiveC.NSObject{
    search: Matter.MTRContentLauncherClusterContentSearch
    autoPlay: Foundation.NSNumber
    data: Swift.String
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}