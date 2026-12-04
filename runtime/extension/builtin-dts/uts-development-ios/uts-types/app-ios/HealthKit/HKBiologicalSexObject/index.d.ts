import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * This class acts as a wrapper for the 
 enumeration.
 */
export class HKBiologicalSexObject extends ObjectiveC.NSObject{
    /**
     * The biological sex.
     */
    biologicalSex: HealthKit.HKBiologicalSex
    constructor();
}