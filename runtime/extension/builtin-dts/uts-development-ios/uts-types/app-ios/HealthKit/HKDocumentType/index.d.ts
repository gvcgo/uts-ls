import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * A sample type used to create queries for documents.
 */
export class HKDocumentType extends HealthKit.HKSampleType{
    /**
     * Creates a document type using the provided identifier.
     * @paramLabel _
     */
    constructor(param1: HealthKit.HKDocumentTypeIdentifier);
}