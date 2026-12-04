import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * An object containing Fast Healthcare Interoperability Resources (FHIR) data.
 */
export class HKFHIRResource extends ObjectiveC.NSObject{
    /**
     * The FHIR version used by this resource.
     */
    fhirVersion: HealthKit.HKFHIRVersion
    /**
     * The value from the FHIR resource’s 
 field.
     */
    resourceType: HealthKit.HKFHIRResourceType
    /**
     * The value from the FHIR resource’s 
 field.
     */
    identifier: Swift.String
    /**
     * The JSON representation of the FHIR resource.
     */
    data: Foundation.Data
    /**
     * The full URL for the source of the FHIR resource.
     */
    sourceURL: Foundation.URL
}