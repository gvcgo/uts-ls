import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * This class acts as a wrapper for the 
 enumeration.
 */
export class HKFitzpatrickSkinTypeObject extends ObjectiveC.NSObject{
    /**
     * The user’s skin type.
     */
    skinType: HealthKit.HKFitzpatrickSkinType
    constructor();
}