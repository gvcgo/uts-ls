import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTROtaSoftwareUpdateRequestorClusterStateTransitionEvent extends ObjectiveC.NSObject{
    previousState: Foundation.NSNumber
    newState: Foundation.NSNumber
    reason: Foundation.NSNumber
    targetSoftwareVersion: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}