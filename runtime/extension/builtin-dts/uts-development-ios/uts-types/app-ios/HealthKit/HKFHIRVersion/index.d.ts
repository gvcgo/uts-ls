import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * The FHIR version.
 */
export class HKFHIRVersion extends ObjectiveC.NSObject{
    /**
     * The standard’s major version number.
     */
    majorVersion: Swift.Int
    /**
     * The standard’s minor version number.
     */
    minorVersion: Swift.Int
    /**
     * The standard’s patch version number.
     */
    patchVersion: Swift.Int
    /**
     * An official release of the FHIR specification.
     */
    fhirRelease: HealthKit.HKFHIRRelease
    /**
     * A string representation of the version.
     */
    stringRepresentation: Swift.String
    /**
     * Creates an FHIR version object from a string representation of the version.
     * @paramLabel fromVersionString
     */
    constructor(fromVersionString: Swift.String);
    /**
     * Returns the primary Second Draft Standard for Trial Use (DSTU2) version.
     */
    static primaryDSTU2(): HKFHIRVersion;
    /**
     * Returns the primary Release 4 (R4) version.
     */
    static primaryR4(): HKFHIRVersion;
}