import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * An object representing an important event during a workout.
 */
export class HKWorkoutEvent extends ObjectiveC.NSObject{
    /**
     * The type of workout event.
     */
    type: HealthKit.HKWorkoutEventType
    /**
     * The time when the transition occurred.
     */
    date: Foundation.Date
    /**
     * The time and duration of the event.
     */
    dateInterval: Foundation.DateInterval
    /**
     * The metadata associated with the workout event.
     */
    metadata: 
    /**
     * Instantiates and returns a new workout event with the specified type, date, and metadata.
     * @paramLabel type
     * @paramLabel date
     */
    constructor(type: HealthKit.HKWorkoutEventType, date: Foundation.Date);
    /**
     * Instantiates and returns a new workout event with the specified type, date, and metadata.
     * @paramLabel type
     * @paramLabel date
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKWorkoutEventType, date: Foundation.Date, metadata: );
    /**
     * Instantiates and returns a new workout event with the specified type, date, and metadata.
     * @paramLabel type
     * @paramLabel dateInterval
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKWorkoutEventType, dateInterval: Foundation.DateInterval, metadata: );
}