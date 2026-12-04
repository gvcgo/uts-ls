import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRTimeSynchronizationClusterTimeZoneType extends ObjectiveC.NSObject{
    offset: Foundation.NSNumber
    validAt: Foundation.NSNumber
    name: Swift.String
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}