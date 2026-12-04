import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as HealthKit from 'HealthKit';

/**
 * A query to access the location data stored in a workout route.
 */
export class HKWorkoutRouteQuery extends HealthKit.HKQuery{
    /**
     * Creates and returns a new query to access the location data associated with a workout route.
     * @paramLabel route
     * @paramLabel dataHandler
     */
    constructor(route: HealthKit.HKWorkoutRoute, dataHandler: (param0: [HealthKit.HKWorkoutRouteQuery, CoreLocation.CLLocation[], Swift.Bool, Error])=> void);
    /**
     * Creates and returns a new query to access the location data associated with a workout route.
     * @paramLabel route
     * @paramLabel dateInterval
     * @paramLabel dataHandler
     */
    constructor(route: HealthKit.HKWorkoutRoute, dateInterval: Foundation.DateInterval, dataHandler: (param0: [HealthKit.HKWorkoutRouteQuery, CoreLocation.CLLocation[], Swift.Bool, Error])=> void);
}