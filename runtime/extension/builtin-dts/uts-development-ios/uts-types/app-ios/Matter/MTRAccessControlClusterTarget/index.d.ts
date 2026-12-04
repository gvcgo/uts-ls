import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRAccessControlClusterTarget extends ObjectiveC.NSObject{
    cluster: Foundation.NSNumber
    endpoint: Foundation.NSNumber
    deviceType: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}