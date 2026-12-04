import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';

/**
 * An event that triggers when the value of a characteristic is within a specified range.
 */
export class HMCharacteristicThresholdRangeEvent extends HomeKit.HMEvent{
    /**
     * Creates a characteristic threshold range event for the specified characteristic and number range.
     * @paramLabel characteristic
     * @paramLabel thresholdRange
     */
    constructor(characteristic: HomeKit.HMCharacteristic, thresholdRange: HomeKit.HMNumberRange);
    /**
     * The characteristic associated with the event.
     */
    characteristic: HomeKit.HMCharacteristic
    /**
     * The range of the characteristic value that triggers the event.
     */
    thresholdRange: HomeKit.HMNumberRange
}