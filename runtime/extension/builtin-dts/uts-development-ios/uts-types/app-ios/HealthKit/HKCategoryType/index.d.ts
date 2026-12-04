import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * A type that identifies samples that contain a value from a small set of possible values. 
 */
export class HKCategoryType extends HealthKit.HKSampleType{
    /**
     * Creates a category type using the provided identifier.
     * @paramLabel _
     */
    constructor(param1: HealthKit.HKCategoryTypeIdentifier);
}