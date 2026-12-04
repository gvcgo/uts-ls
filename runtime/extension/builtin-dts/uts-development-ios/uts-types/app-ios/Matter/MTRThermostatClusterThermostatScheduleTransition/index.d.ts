import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRThermostatClusterThermostatScheduleTransition extends ObjectiveC.NSObject{
    transitionTime: Foundation.NSNumber
    heatSetpoint: Foundation.NSNumber
    coolSetpoint: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}