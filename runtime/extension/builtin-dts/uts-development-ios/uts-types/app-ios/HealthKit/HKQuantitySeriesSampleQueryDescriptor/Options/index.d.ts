import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

export namespace HKQuantitySeriesSampleQueryDescriptor{
    /**
     * Options used when querying series data.
     */
    export class Options{
        /**
         * An option indicating that the results should include a reference to the quantity sample that contains the series data.
         */
        static includeSample: HealthKit.HKQuantitySeriesSampleQueryDescriptor.Options
        /**
         * An option indicating that the results are grouped by the containing quantity sample’s start date.
         */
        static orderByQuantitySampleStartDate: HealthKit.HKQuantitySeriesSampleQueryDescriptor.Options
        /**
         * The raw value for the options.
         */
        rawValue: Swift.Int
        /**
         * Creates a set that includes an option that corresponds to the provided raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
    }
}