import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class MTRChannelClusterLineupInfo extends ObjectiveC.NSObject{
    operatorName: Swift.String
    lineupName: Swift.String
    postalCode: Swift.String
    lineupInfoType: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}