import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * his class acts as a wrapper for the 
 enumeration.
 */
export class HKWheelchairUseObject extends ObjectiveC.NSObject{
    /**
     * A value indicating the user’s wheelchair use.
     */
    wheelchairUse: HealthKit.HKWheelchairUse
    constructor();
}