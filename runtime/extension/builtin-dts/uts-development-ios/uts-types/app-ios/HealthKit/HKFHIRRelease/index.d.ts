import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * Official releases of the FHIR specification.
 */
export class HKFHIRRelease{
    /**
     * Creates a new release from the provided string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The Second Draft Standard for Trial Use (DSTU2) release.
     */
    static dstu2: HealthKit.HKFHIRRelease
    /**
     * The Release 4 (R4) release.
     */
    static r4: HealthKit.HKFHIRRelease
    /**
     * An unknown release.
     */
    static unknown: HealthKit.HKFHIRRelease
}