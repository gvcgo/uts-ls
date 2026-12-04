import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * A workout sample that stores information about a single physical activity. 
 */
export class HKWorkout extends HealthKit.HKSample{
    /**
     * The type of activity performed during the workout.
     */
    workoutActivityType: HealthKit.HKWorkoutActivityType
    /**
     * An array of workout event objects. 
     */
    workoutEvents: HealthKit.HKWorkoutEvent[]
    workoutActivities: HealthKit.HKWorkoutActivity[]
    /**
     * The workout’s duration.
     */
    duration: Swift.Double
    /**
     * The total active energy burned during the workout.
     */
    totalEnergyBurned: HealthKit.HKQuantity
    /**
     * The total distance traveled during the workout.
     */
    totalDistance: HealthKit.HKQuantity
    /**
     * The total stroke count for the workout.
     */
    totalSwimmingStrokeCount: HealthKit.HKQuantity
    /**
     * The total number of flights of stairs climbed during the workout.
     */
    totalFlightsClimbed: HealthKit.HKQuantity
    /**
     * A dictionary that contains all the statistics for the workout.
     */
    allStatistics: 
    /**
     * Returns the workout’s statistics for the provided quantity type.
     * @paramLabel for
     */
    statistics(_for: HealthKit.HKQuantityType): HealthKit.HKStatistics;
    /**
     * Instantiates a workout using a variety of data, including the number of strokes while swimming.
     * @paramLabel activityType
     * @paramLabel start
     * @paramLabel end
     */
    constructor(activityType: HealthKit.HKWorkoutActivityType, start: Foundation.Date, end: Foundation.Date);
    /**
     * Instantiates a workout using a variety of data, including the number of strokes while swimming.
     * @paramLabel activityType
     * @paramLabel start
     * @paramLabel end
     * @paramLabel workoutEvents
     * @paramLabel totalEnergyBurned
     * @paramLabel totalDistance
     * @paramLabel metadata
     */
    constructor(activityType: HealthKit.HKWorkoutActivityType, start: Foundation.Date, end: Foundation.Date, workoutEvents: HealthKit.HKWorkoutEvent[], totalEnergyBurned: HealthKit.HKQuantity, totalDistance: HealthKit.HKQuantity, metadata: );
    /**
     * Instantiates a workout using a variety of data, including the number of strokes while swimming.
     * @paramLabel activityType
     * @paramLabel start
     * @paramLabel end
     * @paramLabel workoutEvents
     * @paramLabel totalEnergyBurned
     * @paramLabel totalDistance
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(activityType: HealthKit.HKWorkoutActivityType, start: Foundation.Date, end: Foundation.Date, workoutEvents: HealthKit.HKWorkoutEvent[], totalEnergyBurned: HealthKit.HKQuantity, totalDistance: HealthKit.HKQuantity, device: HealthKit.HKDevice, metadata: );
    /**
     * Instantiates a workout using a variety of data, including the number of strokes while swimming.
     * @paramLabel activityType
     * @paramLabel start
     * @paramLabel end
     * @paramLabel duration
     * @paramLabel totalEnergyBurned
     * @paramLabel totalDistance
     * @paramLabel metadata
     */
    constructor(activityType: HealthKit.HKWorkoutActivityType, start: Foundation.Date, end: Foundation.Date, duration: Swift.Double, totalEnergyBurned: HealthKit.HKQuantity, totalDistance: HealthKit.HKQuantity, metadata: );
    /**
     * Instantiates a workout using a variety of data, including the number of strokes while swimming.
     * @paramLabel activityType
     * @paramLabel start
     * @paramLabel end
     * @paramLabel duration
     * @paramLabel totalEnergyBurned
     * @paramLabel totalDistance
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(activityType: HealthKit.HKWorkoutActivityType, start: Foundation.Date, end: Foundation.Date, duration: Swift.Double, totalEnergyBurned: HealthKit.HKQuantity, totalDistance: HealthKit.HKQuantity, device: HealthKit.HKDevice, metadata: );
    /**
     * Instantiates a workout using a variety of data, including the number of strokes while swimming.
     * @paramLabel activityType
     * @paramLabel start
     * @paramLabel end
     * @paramLabel workoutEvents
     * @paramLabel totalEnergyBurned
     * @paramLabel totalDistance
     * @paramLabel totalSwimmingStrokeCount
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(activityType: HealthKit.HKWorkoutActivityType, start: Foundation.Date, end: Foundation.Date, workoutEvents: HealthKit.HKWorkoutEvent[], totalEnergyBurned: HealthKit.HKQuantity, totalDistance: HealthKit.HKQuantity, totalSwimmingStrokeCount: HealthKit.HKQuantity, device: HealthKit.HKDevice, metadata: );
    /**
     * Instantiates a workout using a variety of data, including the number of strokes while swimming.
     * @paramLabel activityType
     * @paramLabel start
     * @paramLabel end
     * @paramLabel workoutEvents
     * @paramLabel totalEnergyBurned
     * @paramLabel totalDistance
     * @paramLabel totalFlightsClimbed
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(activityType: HealthKit.HKWorkoutActivityType, start: Foundation.Date, end: Foundation.Date, workoutEvents: HealthKit.HKWorkoutEvent[], totalEnergyBurned: HealthKit.HKQuantity, totalDistance: HealthKit.HKQuantity, totalFlightsClimbed: HealthKit.HKQuantity, device: HealthKit.HKDevice, metadata: );
}