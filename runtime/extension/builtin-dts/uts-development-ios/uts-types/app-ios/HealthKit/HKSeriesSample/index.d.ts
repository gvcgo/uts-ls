import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * An abstract base class that defines samples that contain a series of items.
 */
export class HKSeriesSample extends HealthKit.HKSample{
    /**
     * The number of items in the series.
     */
    count: Swift.Int
}