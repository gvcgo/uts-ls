import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreMotion from 'CoreMotion';

/**
 * The data for a single motion update event. 
 */
export class CMMotionActivity extends CoreMotion.CMLogItem{
    /**
     * The confidence in the assessment of the motion type.
     */
    confidence: CoreMotion.CMMotionActivityConfidence
    /**
     * The time at which the change in motion occurred.
     */
    startDate: Foundation.Date
    /**
     * A Boolean indicating whether the type of motion is unknown.
     */
    unknown: Swift.Bool
    /**
     * A Boolean indicating whether the device is stationary.
     */
    stationary: Swift.Bool
    /**
     * A Boolean indicating whether the device is on a walking person.
     */
    walking: Swift.Bool
    /**
     * A Boolean indicating whether the device is on a running person.
     */
    running: Swift.Bool
    /**
     * A Boolean indicating whether the device is in an automobile.
     */
    automotive: Swift.Bool
    /**
     * A Boolean indicating whether the device is in a bicycle.
     */
    cycling: Swift.Bool
    constructor();
}