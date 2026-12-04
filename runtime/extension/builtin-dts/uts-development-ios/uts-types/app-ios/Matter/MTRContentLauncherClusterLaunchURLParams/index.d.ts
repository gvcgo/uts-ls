import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Matter from 'Matter';
import * as Swift from 'Swift';

export class MTRContentLauncherClusterLaunchURLParams extends ObjectiveC.NSObject{
    contentURL: Swift.String
    displayString: Swift.String
    brandingInformation: Matter.MTRContentLauncherClusterBrandingInformation
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}