import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A sample that represents a discrete quantity.
 */
export class HKDiscreteQuantitySample extends HealthKit.HKQuantitySample{
    /**
     * The minimum value contained by the sample.
     */
    minimumQuantity: HealthKit.HKQuantity
    /**
     * The average of all quantities contained by the sample.
     */
    averageQuantity: HealthKit.HKQuantity
    /**
     * The maximum quantity contained by the sample.
     */
    maximumQuantity: HealthKit.HKQuantity
    /**
     * The most recent quantity contained by the sample.
     */
    mostRecentQuantity: HealthKit.HKQuantity
    /**
     * The date interval for the most recent quantity contained by the sample.
     */
    mostRecentQuantityDateInterval: Foundation.DateInterval
    /**
     * @paramLabel type
     * @paramLabel quantity
     * @paramLabel start
     * @paramLabel end
     */
    constructor(type: HealthKit.HKQuantityType, quantity: HealthKit.HKQuantity, start: Foundation.Date, end: Foundation.Date);
    /**
     * @paramLabel type
     * @paramLabel quantity
     * @paramLabel start
     * @paramLabel end
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKQuantityType, quantity: HealthKit.HKQuantity, start: Foundation.Date, end: Foundation.Date, metadata: );
    /**
     * @paramLabel type
     * @paramLabel quantity
     * @paramLabel start
     * @paramLabel end
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKQuantityType, quantity: HealthKit.HKQuantity, start: Foundation.Date, end: Foundation.Date, device: HealthKit.HKDevice, metadata: );
}