import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRDoorLockClusterGetWeekDayScheduleParams extends ObjectiveC.NSObject{
    weekDayIndex: Foundation.NSNumber
    userIndex: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}