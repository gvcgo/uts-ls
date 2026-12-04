import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * This class acts as a wrapper for the 
 enumeration.
 */
export class HKBloodTypeObject extends ObjectiveC.NSObject{
    /**
     * The blood type.
     */
    bloodType: HealthKit.HKBloodType
    constructor();
}