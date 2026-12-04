import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * An object indicating the source of a HealthKit sample.
 */
export class HKSourceRevision extends ObjectiveC.NSObject{
    /**
     * The source for a sample.
     */
    source: HealthKit.HKSource
    /**
     * A string that identifies a particular version of the source.
     */
    version: Swift.String
    /**
     * A string that identifies the device used to save a sample. 
     */
    productType: Swift.String
    /**
     * A string that identifies the operating system used to save a sample.
     */
    operatingSystemVersion: Foundation.OperatingSystemVersion
    /**
     * Initializes a new source revision object with the provided source, version, product type, and operating system.
     * @paramLabel source
     * @paramLabel version
     * @paramLabel productType
     * @paramLabel operatingSystemVersion
     */
    constructor(source: HealthKit.HKSource, version: Swift.String, productType: Swift.String, operatingSystemVersion: Foundation.OperatingSystemVersion);
    /**
     * Initializes a new source revision object with the provided source, version, product type, and operating system.
     * @paramLabel source
     * @paramLabel version
     */
    constructor(source: HealthKit.HKSource, version: Swift.String);
}