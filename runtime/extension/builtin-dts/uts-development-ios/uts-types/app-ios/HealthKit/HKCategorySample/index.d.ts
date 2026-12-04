import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * A sample with values from a short list of possible values.
 */
export class HKCategorySample extends HealthKit.HKSample{
    /**
     * The category type for this sample.
     */
    categoryType: HealthKit.HKCategoryType
    /**
     * The category value for this sample.
     */
    value: Swift.Int
    /**
     * Creates a newly instantiated category sample including the provided device and metadata.
     * @paramLabel type
     * @paramLabel value
     * @paramLabel start
     * @paramLabel end
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKCategoryType, value: Swift.Int, start: Foundation.Date, end: Foundation.Date, metadata: );
    /**
     * Creates a newly instantiated category sample including the provided device and metadata.
     * @paramLabel type
     * @paramLabel value
     * @paramLabel start
     * @paramLabel end
     */
    constructor(type: HealthKit.HKCategoryType, value: Swift.Int, start: Foundation.Date, end: Foundation.Date);
    /**
     * Creates a newly instantiated category sample including the provided device and metadata.
     * @paramLabel type
     * @paramLabel value
     * @paramLabel start
     * @paramLabel end
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKCategoryType, value: Swift.Int, start: Foundation.Date, end: Foundation.Date, device: HealthKit.HKDevice, metadata: );
}