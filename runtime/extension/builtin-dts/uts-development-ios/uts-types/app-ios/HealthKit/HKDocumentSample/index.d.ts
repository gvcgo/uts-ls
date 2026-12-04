import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * An abstract class that represents a health document in the HealthKit store.
 */
export class HKDocumentSample extends HealthKit.HKSample{
    /**
     * The type of document represented by the sample.
     */
    documentType: HealthKit.HKDocumentType
}