import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * The FHIR resource types supported in HealthKit.
 */
export class HKFHIRResourceType{
    /**
     * Returns a new resource type for the provided string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A type that identifies FHIR resources for allergies and intolerances.
     */
    static allergyIntolerance: HealthKit.HKFHIRResourceType
    /**
     * A type that identifies FHIR resources for a condition, problem, diagnosis, or other event.
     */
    static condition: HealthKit.HKFHIRResourceType
    /**
     * A type that identifies FHIR resources containing information about the user’s insurance coverage.
     */
    static coverage: HealthKit.HKFHIRResourceType
    /**
     * A type that identifies FHIR resources for the administration of vaccines.
     */
    static immunization: HealthKit.HKFHIRResourceType
    /**
     * A type that identifies FHIR resources for the delivery of medication (usually in response to a prescription).
     */
    static medicationDispense: HealthKit.HKFHIRResourceType
    /**
     * A type that identifies FHIR resources for prescriptions or other orders for medication.
     */
    static medicationOrder: HealthKit.HKFHIRResourceType
    /**
     * A type that identifies FHIR resources for prescriptions or other orders or requests for medication. 
     */
    static medicationRequest: HealthKit.HKFHIRResourceType
    /**
     * A type that identifies FHIR resources for statements about medication taken by the patient.
     */
    static medicationStatement: HealthKit.HKFHIRResourceType
    /**
     * A type that identifies FHIR resources for medical observations, including lab results and vital signs.
     */
    static observation: HealthKit.HKFHIRResourceType
    /**
     * A type that identifies FHIR resources for procedures performed on the patient.
     */
    static procedure: HealthKit.HKFHIRResourceType
}