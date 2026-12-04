import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

export namespace HKQuantitySeriesSampleQueryDescriptor{
    /**
     * A set of results from a quantity series sample descriptor.
     */
    export class Result{
        /**
         * The quantity stored by the data entry.
         */
        quantity: HealthKit.HKQuantity
        /**
         * The date interval for the entry.
         */
        dateInterval: Foundation.DateInterval
        /**
         * The quantity sample that owns the series of data entries.
         */
        sample: HealthKit.HKQuantitySample
        /**
         * Hashes the essential components of the entry by passing them into the given hash function.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hashed value for the entry.
         */
        hashValue: Swift.Int
    }
}