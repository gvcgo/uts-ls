import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRDoorLockClusterGetWeekDayScheduleResponseParams extends ObjectiveC.NSObject{
    weekDayIndex: Foundation.NSNumber
    userIndex: Foundation.NSNumber
    status: Foundation.NSNumber
    daysMask: Foundation.NSNumber
    startHour: Foundation.NSNumber
    startMinute: Foundation.NSNumber
    endHour: Foundation.NSNumber
    endMinute: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}