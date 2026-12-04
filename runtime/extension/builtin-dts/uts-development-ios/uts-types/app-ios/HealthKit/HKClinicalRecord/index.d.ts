import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * A sample that stores a clinical record.
 */
export class HKClinicalRecord extends HealthKit.HKSample{
    /**
     * An identifier that indicates the type of record, such as an allergic reaction, a lab result, or a medical procedure.
     */
    clinicalType: HealthKit.HKClinicalType
    /**
     * The primary display name as shown in the Health app.
     */
    displayName: Swift.String
    /**
     * The Fast Healthcare Interoperability Resources (FHIR) data for this record.
     */
    fhirResource: HealthKit.HKFHIRResource
}