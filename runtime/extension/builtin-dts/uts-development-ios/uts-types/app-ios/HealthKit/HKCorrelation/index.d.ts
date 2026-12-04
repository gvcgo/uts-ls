import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * A sample that groups multiple related samples into a single entry.
 */
export class HKCorrelation extends HealthKit.HKSample{
    /**
     * The type for this correlation.
     */
    correlationType: HealthKit.HKCorrelationType
    /**
     * The set of sample objects that make up the correlation.
     */
    objects: Swift.Set<HealthKit.HKSample>
    /**
     * Instantiates and returns a new correlation instance with the provided device and metadata.
     * @paramLabel type
     * @paramLabel start
     * @paramLabel end
     * @paramLabel objects
     */
    constructor(type: HealthKit.HKCorrelationType, start: Foundation.Date, end: Foundation.Date, objects: Swift.Set<HealthKit.HKSample>);
    /**
     * Instantiates and returns a new correlation instance with the provided device and metadata.
     * @paramLabel type
     * @paramLabel start
     * @paramLabel end
     * @paramLabel objects
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKCorrelationType, start: Foundation.Date, end: Foundation.Date, objects: Swift.Set<HealthKit.HKSample>, metadata: );
    /**
     * Instantiates and returns a new correlation instance with the provided device and metadata.
     * @paramLabel type
     * @paramLabel start
     * @paramLabel end
     * @paramLabel objects
     * @paramLabel device
     * @paramLabel metadata
     */
    constructor(type: HealthKit.HKCorrelationType, start: Foundation.Date, end: Foundation.Date, objects: Swift.Set<HealthKit.HKSample>, device: HealthKit.HKDevice, metadata: );
    /**
     * Returns a set containing all the objects of the specified type in the correlation.
     * @paramLabel for
     */
    objects(_for: HealthKit.HKObjectType): Swift.Set<HealthKit.HKSample>;
}