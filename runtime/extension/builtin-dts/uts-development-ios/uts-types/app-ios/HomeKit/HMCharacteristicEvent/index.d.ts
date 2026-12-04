import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';

export class HMCharacteristicEvent<TriggerValueType> extends HomeKit.HMEvent{
    /**
     * Creates a new characteristic event which triggers when the specified characteristic reaches the specified value.
     * @paramLabel characteristic
     * @paramLabel triggerValue
     */
    constructor<TriggerValueType>(characteristic: HomeKit.HMCharacteristic, triggerValue: TriggerValueType);
    /**
     * The characteristic associated with the event.
     */
    characteristic: HomeKit.HMCharacteristic
    /**
     * The value of the characteristic that triggers the event.
     */
    triggerValue: TriggerValueType
    /**
     * Changes the trigger value associated with this event.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateTriggerValue<TriggerValueType>(param1: TriggerValueType, completionHandler: (param0: (Error))=> void): void;
}