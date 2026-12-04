import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * A sample that represents a quantity, including the value and the units.
 */
export class HKQuantitySample extends HealthKit.HKSample{
    /**
     * The quantity type for this sample.
     */
    quantityType: HealthKit.HKQuantityType
    /**
     * The quantity for this sample.
     */
    quantity: HealthKit.HKQuantity
    /**
     * The number of quantities contained in this sample.
     */
    count: Swift.Int
    /**
     * Returns a sample containing a numeric measurement with the provided device and metadata.
     * @paramLabel type
     * @paramLabel quantity
     * @paramLabel start
     * @paramLabel end
     */
    constructor(type: HealthKit.HKQuantityType, quantity: HealthKit.HKQuantity, start: Foundation.Date, end: Foundation.Date);
    /**
     * Returns a sample containing a numeric measurement with the provided device and metadata.
     * @paramLabel type
     * @paramLabel quantity
     * @paramLabel start
     * @paramLabel end
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKQuantityType, quantity: HealthKit.HKQuantity, start: Foundation.Date, end: Foundation.Date, metadata: );
    /**
     * Returns a sample containing a numeric measurement with the provided device and metadata.
     * @paramLabel type
     * @paramLabel quantity
     * @paramLabel start
     * @paramLabel end
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKQuantityType, quantity: HealthKit.HKQuantity, start: Foundation.Date, end: Foundation.Date, device: HealthKit.HKDevice, metadata: );
}