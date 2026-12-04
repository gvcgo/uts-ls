import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRSwitchClusterMultiPressOngoingEvent extends ObjectiveC.NSObject{
    newPosition: Foundation.NSNumber
    currentNumberOfPressesCounted: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}