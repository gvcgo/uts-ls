import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A sample that represents a cumulative quantity.
 */
export class HKCumulativeQuantitySample extends HealthKit.HKQuantitySample{
    /**
     * The sum of all the quantities contained by the sample.
     */
    sumQuantity: HealthKit.HKQuantity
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