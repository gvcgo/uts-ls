import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * A type that identifies samples that contain clinical record data.
 */
export class HKClinicalType extends HealthKit.HKSampleType{
    /**
     * Creates a clinical type using the provided identifier.
     * @paramLabel _
     */
    constructor(param1: HealthKit.HKClinicalTypeIdentifier);
}