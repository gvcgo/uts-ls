import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AUParameterAutomationEvent{
    constructor();
    /**
     * @paramLabel hostTime
     * @paramLabel address
     * @paramLabel value
     * @paramLabel eventType
     * @paramLabel reserved
     */
    constructor(hostTime: Swift.UInt64, address: Swift.UInt64, value: Swift.Float, eventType: AudioToolbox.AUParameterAutomationEventType, reserved: Swift.UInt64);
}