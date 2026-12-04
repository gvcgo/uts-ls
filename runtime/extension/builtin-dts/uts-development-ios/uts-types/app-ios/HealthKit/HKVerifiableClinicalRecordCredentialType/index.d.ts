import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * The type of record returned by a verifiable clinical record query.
 */
export class HKVerifiableClinicalRecordCredentialType{
    /**
     * Creates a record type based on the provided string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A value that represents records about COVID-19.
     */
    static covid19: HealthKit.HKVerifiableClinicalRecordCredentialType
    /**
     * A value that represents immunizations.
     */
    static immunization: HealthKit.HKVerifiableClinicalRecordCredentialType
    /**
     * A value that represents laboratory results.
     */
    static laboratory: HealthKit.HKVerifiableClinicalRecordCredentialType
    /**
     * A value that represents recovery information.
     */
    static recovery: HealthKit.HKVerifiableClinicalRecordCredentialType
}