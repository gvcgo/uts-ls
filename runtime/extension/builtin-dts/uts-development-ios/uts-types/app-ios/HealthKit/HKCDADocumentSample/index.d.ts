import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A Clinical Document Architecture (CDA) sample that stores a single document.
 */
export class HKCDADocumentSample extends HealthKit.HKDocumentSample{
    /**
     * The CDA document.
     */
    document: HealthKit.HKCDADocument
    /**
     * Returns a CDA document sample containing the provided XML document and metadata.
     * @paramLabel data
     * @paramLabel start
     * @paramLabel end
     * @paramLabel metadata
     */
    constructor(data: Foundation.Data, start: Foundation.Date, end: Foundation.Date, metadata: );
}