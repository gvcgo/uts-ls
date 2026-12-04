import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * A type that indicates the data stored in a series sample.
 */
export class HKSeriesType extends HealthKit.HKSampleType{
    /**
     * Returns a series type object for workout routes.
     */
    static workoutRoute(): HKSeriesType;
    /**
     * Returns a series type object for heartbeat data.
     */
    static heartbeat(): HKSeriesType;
}