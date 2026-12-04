import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A sample representing a series of cumulative quantity values.
 */
export class HKCumulativeQuantitySeriesSample extends HealthKit.HKCumulativeQuantitySample{
    /**
     * The sum of all the quantities in the series.
     */
    sum: HealthKit.HKQuantity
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