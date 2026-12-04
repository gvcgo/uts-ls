import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRThermostatClusterGetWeeklyScheduleParams extends ObjectiveC.NSObject{
    daysToReturn: Foundation.NSNumber
    modeToReturn: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}