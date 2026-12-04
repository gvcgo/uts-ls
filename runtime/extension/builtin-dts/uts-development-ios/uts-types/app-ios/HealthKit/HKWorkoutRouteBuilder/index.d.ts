import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as HealthKit from 'HealthKit';

/**
 * A builder object that incrementally constructs a workout route.
 */
export class HKWorkoutRouteBuilder extends HealthKit.HKSeriesBuilder{
    /**
     * Creates and returns a new workout route builder.
     * @paramLabel healthStore
     * @paramLabel device
     */
    constructor(healthStore: HealthKit.HKHealthStore, device: HealthKit.HKDevice);
    /**
     * Adds route data to the builder.
     * @paramLabel _
     * @paramLabel completion
     */
    insertRouteData(param1: CoreLocation.CLLocation[], completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Adds route data to the builder.
     * @paramLabel _
     */
    insertRouteData(param1: CoreLocation.CLLocation[]): void;
    /**
     * Adds metadata to the builder.
     * @paramLabel _
     * @paramLabel completion
     */
    addMetadata(param1: , completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Adds metadata to the builder.
     * @paramLabel _
     */
    addMetadata(param1: ): void;
    /**
     * Creates, saves, and associates the route with the provided workout.
     * @paramLabel with
     * @paramLabel metadata
     * @paramLabel completion
     */
    finishRoute(_with: HealthKit.HKWorkout, metadata: , completion: (param0: [HealthKit.HKWorkoutRoute, Error])=> void): void;
    /**
     * Creates, saves, and associates the route with the provided workout.
     * @paramLabel with
     * @paramLabel metadata
     */
    finishRoute(_with: HealthKit.HKWorkout, metadata: ): HealthKit.HKWorkoutRoute;
}