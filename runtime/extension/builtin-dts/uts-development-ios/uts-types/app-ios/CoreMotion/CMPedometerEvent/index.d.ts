import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Foundation from 'Foundation';

/**
 * A change in the user's pedestrian activity.
 */
export class CMPedometerEvent extends ObjectiveC.NSObject{
    /**
     * The date on which the pedometer event was recorded.
     */
    date: Foundation.Date
    /**
     * The type of change that occurred.
     */
    type: CoreMotion.CMPedometerEventType
    constructor();
}