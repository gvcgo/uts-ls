import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing a Clinical Document Architecture (CDA) document in HealthKit.
 */
export class HKCDADocument extends ObjectiveC.NSObject{
    /**
     * The CDA document stored as XML data.
     */
    documentData: Foundation.Data
    /**
     * The document’s title.
     */
    title: Swift.String
    /**
     * The patient’s name.
     */
    patientName: Swift.String
    /**
     * The document’s author.
     */
    authorName: Swift.String
    /**
     * The name of the organization responsible for the document.
     */
    custodianName: Swift.String
    constructor();
}