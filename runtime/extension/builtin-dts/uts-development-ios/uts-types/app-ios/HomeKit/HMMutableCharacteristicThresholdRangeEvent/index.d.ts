import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';

/**
 * A mutable event that triggers when the value of a characteristic is within a specified range.
 */
export class HMMutableCharacteristicThresholdRangeEvent extends HomeKit.HMCharacteristicThresholdRangeEvent{
    /**
     * The characteristic associated with the event.
     */
    characteristic: HomeKit.HMCharacteristic
    /**
     * The range of the characteristic value that triggers the event.
     */
    thresholdRange: HomeKit.HMNumberRange
    /**
     * @paramLabel characteristic
     * @paramLabel thresholdRange
     */
    constructor(characteristic: HomeKit.HMCharacteristic, thresholdRange: HomeKit.HMNumberRange);
}