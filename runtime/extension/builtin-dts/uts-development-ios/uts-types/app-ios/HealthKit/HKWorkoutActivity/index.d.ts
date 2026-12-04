import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';
import * as Foundation from 'Foundation';

/**
 * An object that describes an activity within a longer workout.
 */
export class HKWorkoutActivity extends ObjectiveC.NSObject{
    /**
     * The activity’s universally unique identifier (UUID).
     */
    uuid: Foundation.UUID
    /**
     * The configuration information for this part of the workout.
     */
    workoutConfiguration: HealthKit.HKWorkoutConfiguration
    /**
     * The activitiy’s start date and time.
     */
    startDate: Foundation.Date
    /**
     * The activity’s end date and time.
     */
    endDate: Foundation.Date
    /**
     * Metadata that describes the activity.
     */
    metadata: 
    /**
     * The activity’s duration, measured in seconds.
     */
    duration: Swift.Double
    /**
     * An array of events associated with the containing workout and occurring during the activity’s duration.
     */
    workoutEvents: HealthKit.HKWorkoutEvent[]
    /**
     * A dictionary that contains all the statistics for the activity.
     */
    allStatistics: 
    /**
     * Returns the activity’s statistics for the provided quantity type.
     * @paramLabel for
     */
    statistics(_for: HealthKit.HKQuantityType): HealthKit.HKStatistics;
    /**
     * Creates a workout activity using the provided configuration, start date, end date, and metadata.
     * @paramLabel workoutConfiguration
     * @paramLabel start
     * @paramLabel end
     * @paramLabel metadata
     */
    constructor(workoutConfiguration: HealthKit.HKWorkoutConfiguration, start: Foundation.Date, end: Foundation.Date, metadata: );
}