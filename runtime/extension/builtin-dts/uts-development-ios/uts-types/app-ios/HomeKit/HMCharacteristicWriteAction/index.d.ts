import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';

export class HMCharacteristicWriteAction<TargetValueType> extends HomeKit.HMAction{
    /**
     * Initialize a characteristic write action with a specified characteristic and target value.
     * @paramLabel characteristic
     * @paramLabel targetValue
     */
    constructor<TargetValueType>(characteristic: HomeKit.HMCharacteristic, targetValue: TargetValueType);
    /**
     * The characteristic whose value is to be written by the action.
     */
    characteristic: HomeKit.HMCharacteristic
    /**
     * The value that will be written to the characteristic when the action is executed.
     */
    targetValue: TargetValueType
    /**
     * Updates the target value.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateTargetValue<TargetValueType>(param1: TargetValueType, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the target value.
     * @paramLabel _
     */
    updateTargetValue<TargetValueType>(param1: TargetValueType): void;
}