import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * The identifiers that create characteristic type objects.
 */
export class HKCharacteristicTypeIdentifier{
    /**
     * Returns a newly initialized characteristic type identifier using the provided string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A characteristic type identifier for the user’s sex. 
     */
    static biologicalSex: HealthKit.HKCharacteristicTypeIdentifier
    /**
     * A characteristic type identifier for the user’s blood type.
     */
    static bloodType: HealthKit.HKCharacteristicTypeIdentifier
    /**
     * A characteristic type identifier for the user’s date of birth.
     */
    static dateOfBirth: HealthKit.HKCharacteristicTypeIdentifier
    /**
     * A characteristic type identifier for the user’s skin type.
     */
    static fitzpatrickSkinType: HealthKit.HKCharacteristicTypeIdentifier
    /**
     * A characteristic identifier for the user’s use of a wheelchair.
     */
    static wheelchairUse: HealthKit.HKCharacteristicTypeIdentifier
    /**
     * A characteristic identifier for the user’s activity mode.
     */
    static activityMoveMode: HealthKit.HKCharacteristicTypeIdentifier
}