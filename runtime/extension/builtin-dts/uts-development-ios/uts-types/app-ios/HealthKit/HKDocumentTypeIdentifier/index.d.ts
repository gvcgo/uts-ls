import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * The identifiers for documents.
 */
export class HKDocumentTypeIdentifier{
    /**
     * Returns a newly initialized document type identifier using the provided string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The CDA Document type identifier, used when requesting permission to read or share CDA documents.
     */
    static CDA: HealthKit.HKDocumentTypeIdentifier
}