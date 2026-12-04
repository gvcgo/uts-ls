import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRAccessControlClusterAccessControlExtensionChangedEvent extends ObjectiveC.NSObject{
    adminNodeID: Foundation.NSNumber
    adminPasscodeID: Foundation.NSNumber
    changeType: Foundation.NSNumber
    latestValue: Matter.MTRAccessControlClusterExtensionEntry
    fabricIndex: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}