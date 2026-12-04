import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRTimeSynchronizationClusterDstOffsetType extends ObjectiveC.NSObject{
    offset: Foundation.NSNumber
    validStarting: Foundation.NSNumber
    validUntil: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}