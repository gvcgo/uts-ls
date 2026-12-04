import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * A type that represents data that doesn’t typically change over time. 
 */
export class HKCharacteristicType extends HealthKit.HKObjectType{
    /**
     * Creates a characteristic type using the provided identifier.
     * @paramLabel _
     */
    constructor(param1: HealthKit.HKCharacteristicTypeIdentifier);
}