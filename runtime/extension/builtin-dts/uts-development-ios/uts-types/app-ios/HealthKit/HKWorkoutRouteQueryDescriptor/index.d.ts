export * from "./Results"

import * as HealthKit from 'HealthKit';

/**
 * A query interface that reads the location data stored in a workout route using Swift concurrency.
 */
export class HKWorkoutRouteQueryDescriptor{
    /**
     * A workout route sample that contains locations.
     */
    workoutRoute: HealthKit.HKWorkoutRoute
    /**
     * Creates a query descriptor that reads locations from the provided workout route sample.
     * @paramLabel _
     */
    constructor(param1: HealthKit.HKWorkoutRoute);
    /**
     * Runs a one-shot query that returns an asynchronous sequence of data representing individual locations.
     * @paramLabel for
     */
    results(_for: HealthKit.HKHealthStore): HealthKit.HKWorkoutRouteQueryDescriptor.Results;
}