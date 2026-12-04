import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * Type identifiers for the different categories of clinical records.
 */
export class HKClinicalTypeIdentifier{
    /**
     * Returns a new clinical record type identifier for the provided string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A type identifier for records of allergic or intolerant reactions.
     */
    static allergyRecord: HealthKit.HKClinicalTypeIdentifier
    /**
     * A type identifier for records of a condition, problem, diagnosis, or other event.
     */
    static conditionRecord: HealthKit.HKClinicalTypeIdentifier
    /**
     * A type identifier for records of the current or historical administration of vaccines.
     */
    static immunizationRecord: HealthKit.HKClinicalTypeIdentifier
    /**
     * A type identifier for records of lab results.
     */
    static labResultRecord: HealthKit.HKClinicalTypeIdentifier
    /**
     * A type identifier for records of medication.
     */
    static medicationRecord: HealthKit.HKClinicalTypeIdentifier
    /**
     * A type identifier for records of procedures.
     */
    static procedureRecord: HealthKit.HKClinicalTypeIdentifier
    /**
     * A type identifier for records of vital signs.
     */
    static vitalSignRecord: HealthKit.HKClinicalTypeIdentifier
    /**
     * A type identifier for records containing information about the user’s insurance coverage.
     */
    static coverageRecord: HealthKit.HKClinicalTypeIdentifier
}