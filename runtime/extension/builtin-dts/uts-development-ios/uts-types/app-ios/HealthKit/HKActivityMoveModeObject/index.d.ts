import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * An object that contains a movement mode value.
 */
export class HKActivityMoveModeObject extends ObjectiveC.NSObject{
    /**
     * A property that contains the movement mode value.
     */
    activityMoveMode: HealthKit.HKActivityMoveMode
    constructor();
}