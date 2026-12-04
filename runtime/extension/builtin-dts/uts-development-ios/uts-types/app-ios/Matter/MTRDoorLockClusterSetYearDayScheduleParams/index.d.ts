import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRDoorLockClusterSetYearDayScheduleParams extends ObjectiveC.NSObject{
    yearDayIndex: Foundation.NSNumber
    userIndex: Foundation.NSNumber
    localStartTime: Foundation.NSNumber
    localEndTime: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}