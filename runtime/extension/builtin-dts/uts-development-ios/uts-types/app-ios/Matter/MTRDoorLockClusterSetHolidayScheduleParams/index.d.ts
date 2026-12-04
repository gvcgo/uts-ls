import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRDoorLockClusterSetHolidayScheduleParams extends ObjectiveC.NSObject{
    holidayIndex: Foundation.NSNumber
    localStartTime: Foundation.NSNumber
    localEndTime: Foundation.NSNumber
    operatingMode: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}