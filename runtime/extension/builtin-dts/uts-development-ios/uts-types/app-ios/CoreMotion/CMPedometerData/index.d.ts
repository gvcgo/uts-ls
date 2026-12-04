import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Foundation from 'Foundation';

/**
 * Information about the distance traveled by a user on foot. 
 */
export class CMPedometerData extends ObjectiveC.NSObject{
    /**
     * The start time for the pedometer data. 
     */
    startDate: Foundation.Date
    /**
     * The end time for the pedometer data. 
     */
    endDate: Foundation.Date
    /**
     * The number of steps taken by the user.
     */
    numberOfSteps: Foundation.NSNumber
    /**
     * The estimated distance (in meters) traveled by the user.
     */
    distance: Foundation.NSNumber
    /**
     * The approximate number of floors ascended by walking. 
     */
    floorsAscended: Foundation.NSNumber
    /**
     * The approximate number of floors descended by walking.
     */
    floorsDescended: Foundation.NSNumber
    /**
     * The current pace of the user, measured in seconds per meter.
     */
    currentPace: Foundation.NSNumber
    /**
     * The rate at which steps are taken, measured in steps per second.
     */
    currentCadence: Foundation.NSNumber
    /**
     * The average pace of the user, measured in seconds per meter.
     */
    averageActivePace: Foundation.NSNumber
    constructor();
}