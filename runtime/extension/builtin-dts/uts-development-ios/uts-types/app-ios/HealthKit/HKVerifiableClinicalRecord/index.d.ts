import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * A sample that represents the contents of a SMART Health Card or EU Digital COVID Certificate.
 */
export class HKVerifiableClinicalRecord extends HealthKit.HKSample{
    /**
     * An array of strings representing the types of records contained in the card.
     */
    recordTypes: Swift.String[]
    /**
     * An identifier that represents the card’s issuer.
     */
    issuerIdentifier: Swift.String
    /**
     * Data about the person whose clinical data the card contains.
     */
    subject: HealthKit.HKVerifiableClinicalRecordSubject
    /**
     * The date when the issuer created the card.
     */
    issuedDate: Foundation.Date
    /**
     * A date relevant to this record, such as when the issuer administered a vaccine or performed a test.
     */
    relevantDate: Foundation.Date
    /**
     * The date when the card expires.
     */
    expirationDate: Foundation.Date
    /**
     * A human-readable description of the card’s contents.
     */
    itemNames: Swift.String[]
    /**
     * The source for the verifiable clinical record
     */
    sourceType: HealthKit.HKVerifiableClinicalRecordSourceType
    /**
     * A raw representation of the record’s data.
     */
    dataRepresentation: Foundation.Data
    /**
     * A raw representation of the SMART Health Card’s contents.
     */
    jwsRepresentation: Foundation.Data
}