import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A builder object for incrementally building a sample that contains multiple quantities.
 */
export class HKQuantitySeriesSampleBuilder extends ObjectiveC.NSObject{
    /**
     * Creates a new quantity series builder.
     * @paramLabel healthStore
     * @paramLabel quantityType
     * @paramLabel startDate
     * @paramLabel device
     */
    constructor(healthStore: HealthKit.HKHealthStore, quantityType: HealthKit.HKQuantityType, startDate: Foundation.Date, device: HealthKit.HKDevice);
    /**
     * The quantity type for the series.
     */
    quantityType: HealthKit.HKQuantityType
    /**
     * The starting date and time for the sample.
     */
    startDate: Foundation.Date
    /**
     * The device providing the data.
     */
    device: HealthKit.HKDevice
    /**
     * Adds a new quantity to the series with the provided date interval.
     * @paramLabel _
     * @paramLabel for
     */
    insert(param1: HealthKit.HKQuantity, _for: Foundation.DateInterval): void;
    /**
     * Adds a new quantity to the series with the provided date interval.
     * @paramLabel _
     * @paramLabel at
     */
    insert(param1: HealthKit.HKQuantity, at: Foundation.Date): void;
    /**
     * Finalizes the series with the provided end date, and returns the resulting quantity samples.
     * @paramLabel metadata
     * @paramLabel endDate
     * @paramLabel completion
     */
    finishSeries(metadata: , endDate: Foundation.Date, completion: (param0: [HealthKit.HKQuantitySample[], Error])=> void): void;
    /**
     * Finalizes the series with the provided end date, and returns the resulting quantity samples.
     * @paramLabel metadata
     * @paramLabel endDate
     */
    finishSeries(metadata: , endDate: Foundation.Date): HealthKit.HKQuantitySample[];
    /**
     * Finalizes the series with the provided end date, and returns the resulting quantity samples.
     * @paramLabel metadata
     * @paramLabel completion
     */
    finishSeries(metadata: , completion: (param0: [HealthKit.HKQuantitySample[], Error])=> void): void;
    /**
     * Finalizes the series with the provided end date, and returns the resulting quantity samples.
     * @paramLabel metadata
     */
    finishSeries(metadata: ): HealthKit.HKQuantitySample[];
    /**
     * Discards all previously collected data and invalidates the builder.
     */
    discard(): void;
}