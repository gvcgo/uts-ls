import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRChannelClusterChannelInfo extends ObjectiveC.NSObject{
    majorNumber: Foundation.NSNumber
    minorNumber: Foundation.NSNumber
    name: Swift.String
    callSign: Swift.String
    affiliateCallSign: Swift.String
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}