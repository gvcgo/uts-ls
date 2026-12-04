import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRThermostatClusterGetWeeklyScheduleResponseParams extends ObjectiveC.NSObject{
    numberOfTransitionsForSequence: Foundation.NSNumber
    dayOfWeekForSequence: Foundation.NSNumber
    modeForSequence: Foundation.NSNumber
    transitions: any[]
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}