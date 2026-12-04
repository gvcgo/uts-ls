import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A descriptor that specifies a set of samples based on the data type and a predicate.
 */
export class HKQueryDescriptor extends ObjectiveC.NSObject{
    /**
     * The data type of samples that match this descriptor.
     */
    sampleType: HealthKit.HKSampleType
    /**
     * The predicate that filters samples matching this descriptor.
     */
    predicate: Foundation.NSPredicate
    /**
     * Creates a new descriptor for the data type and predicate you provided.
     * @paramLabel sampleType
     * @paramLabel predicate
     */
    constructor(sampleType: HealthKit.HKSampleType, predicate: Foundation.NSPredicate);
}