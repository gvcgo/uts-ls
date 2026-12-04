import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * An object that contains configuration information about a workout session.
 */
export class HKWorkoutConfiguration extends ObjectiveC.NSObject{
    /**
     * The workout session’s activity type.
     */
    activityType: HealthKit.HKWorkoutActivityType
    /**
     * The workout session’s location.
     */
    locationType: HealthKit.HKWorkoutSessionLocationType
    /**
     * The workout session’s swimming location.
     */
    swimmingLocationType: HealthKit.HKWorkoutSwimmingLocationType
    /**
     * The length of the lap for a workout session.
     */
    lapLength: HealthKit.HKQuantity
    constructor();
}