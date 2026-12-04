import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRAccessControlClusterAccessControlEntryChangedEvent extends ObjectiveC.NSObject{
    adminNodeID: Foundation.NSNumber
    adminPasscodeID: Foundation.NSNumber
    changeType: Foundation.NSNumber
    latestValue: Matter.MTRAccessControlClusterAccessControlEntry
    fabricIndex: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}