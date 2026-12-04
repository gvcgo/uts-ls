import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';

export class HMMutableCharacteristicEvent<TriggerValueType> extends HomeKit.HMCharacteristicEvent<Foundation.NSCopying>{
    /**
     * The characteristic associated with the event.
     */
    characteristic: HomeKit.HMCharacteristic
    /**
     * The value of the characteristic that triggers the event.
     */
    triggerValue: TriggerValueType
    /**
     * @paramLabel characteristic
     * @paramLabel triggerValue
     */
    constructor<TriggerValueType>(characteristic: HomeKit.HMCharacteristic, triggerValue: Foundation.NSCopying);
}