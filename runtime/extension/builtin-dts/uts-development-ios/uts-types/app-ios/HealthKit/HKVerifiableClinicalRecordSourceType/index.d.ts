import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * The source type for the verifiable clinical record.
 */
export class HKVerifiableClinicalRecordSourceType{
    /**
     * Creates a source type based on the provided string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A value indicating SMART health cards.
     */
    static smartHealthCard: HealthKit.HKVerifiableClinicalRecordSourceType
    /**
     * A value indicating EU Digital COVID Certificates.
     */
    static euDigitalCOVIDCertificate: HealthKit.HKVerifiableClinicalRecordSourceType
}