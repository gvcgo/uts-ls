import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A builder object that incrementally constructs a workout.
 */
export class HKWorkoutBuilder extends ObjectiveC.NSObject{
    /**
     * The device associated with the workout.
     */
    device: HealthKit.HKDevice
    /**
     * The workout’s start date and time.
     */
    startDate: Foundation.Date
    /**
     * The workout’s end date and time.
     */
    endDate: Foundation.Date
    /**
     * The configuration information for the workout.
     */
    workoutConfiguration: HealthKit.HKWorkoutConfiguration
    /**
     * The metadata the builder saves with the workout.
     */
    metadata: 
    /**
     * The list of events added to the workout.
     */
    workoutEvents: HealthKit.HKWorkoutEvent[]
    workoutActivities: HealthKit.HKWorkoutActivity[]
    /**
     * A dictionary that contains all the statistics for the workout builder.
     */
    allStatistics: 
    /**
     * Returns a new workout builder object that is not connected to a workout session or other data source.
     * @paramLabel healthStore
     * @paramLabel configuration
     * @paramLabel device
     */
    constructor(healthStore: HealthKit.HKHealthStore, configuration: HealthKit.HKWorkoutConfiguration, device: HealthKit.HKDevice);
    /**
     * Sets the workout’s start date and begins building the workout.
     * @paramLabel withStart
     * @paramLabel completion
     */
    beginCollection(withStart: Foundation.Date, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Sets the workout’s start date and begins building the workout.
     * @paramLabel at
     */
    beginCollection(at: Foundation.Date): void;
    /**
     * Adds a sample to be associated with the workout.
     * @paramLabel _
     * @paramLabel completion
     */
    add(param1: HealthKit.HKSample[], completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * @paramLabel _
     */
    addSamples(param1: HealthKit.HKSample[]): void;
    /**
     * Adds a workout event to the builder.
     * @paramLabel _
     * @paramLabel completion
     */
    addWorkoutEvents(param1: HealthKit.HKWorkoutEvent[], completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Adds a workout event to the builder.
     * @paramLabel _
     */
    addWorkoutEvents(param1: HealthKit.HKWorkoutEvent[]): void;
    /**
     * Adds metadata to be saved with the workout.
     * @paramLabel _
     * @paramLabel completion
     */
    addMetadata(param1: , completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Adds metadata to be saved with the workout.
     * @paramLabel _
     */
    addMetadata(param1: ): void;
    /**
     * Adds a workout activity to the workout builder.
     * @paramLabel _
     * @paramLabel completion
     */
    addWorkoutActivity(param1: HealthKit.HKWorkoutActivity, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Adds a workout activity to the workout builder.
     * @paramLabel _
     */
    addWorkoutActivity(param1: HealthKit.HKWorkoutActivity): void;
    /**
     * Sets the end date for a workout activity that you’ve already added to the workout builder.
     * @paramLabel uuid
     * @paramLabel end
     * @paramLabel completion
     */
    updateActivity(uuid: Foundation.UUID, end: Foundation.Date, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Sets the end date for a workout activity that you’ve already added to the workout builder.
     * @paramLabel uuid
     * @paramLabel end
     */
    updateActivity(uuid: Foundation.UUID, end: Foundation.Date): void;
    /**
     * Sets the end date for a workout activity that you’ve already added to the workout builder.
     * @paramLabel uuid
     * @paramLabel adding
     * @paramLabel completion
     */
    updateActivity(uuid: Foundation.UUID, adding: , completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Sets the end date for a workout activity that you’ve already added to the workout builder.
     * @paramLabel uuid
     * @paramLabel adding
     */
    updateActivity(uuid: Foundation.UUID, adding: ): void;
    /**
     * Stops the collection of data, sets the workout’s end date, and deactivates the workout builder.
     * @paramLabel withEnd
     * @paramLabel completion
     */
    endCollection(withEnd: Foundation.Date, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Stops the collection of data, sets the workout’s end date, and deactivates the workout builder.
     * @paramLabel at
     */
    endCollection(at: Foundation.Date): void;
    /**
     * Creates the workout, using the samples and events added to the builder, and saves it to the HealthKit store.
     * @paramLabel completion
     */
    finishWorkout(completion: (param0: [HealthKit.HKWorkout, Error])=> void): void;
    /**
     * Creates the workout, using the samples and events added to the builder, and saves it to the HealthKit store.
     */
    finishWorkout(): HealthKit.HKWorkout;
    /**
     * Stops the collection of data and discards the current results without saving the workout.
     */
    discardWorkout(): void;
    /**
     * Calculates the duration of the workout at the specified time.
     * @paramLabel at
     */
    elapsedTime(at: Foundation.Date): Swift.Double;
    /**
     * Returns the statistics calculated for matching samples added to the workout.
     * @paramLabel for
     */
    statistics(_for: HealthKit.HKQuantityType): HealthKit.HKStatistics;
    /**
     * Returns the series builder for the specified type, creating a new builder, if necessary.
     * @paramLabel for
     */
    seriesBuilder(_for: HealthKit.HKSeriesType): HealthKit.HKSeriesBuilder;
}