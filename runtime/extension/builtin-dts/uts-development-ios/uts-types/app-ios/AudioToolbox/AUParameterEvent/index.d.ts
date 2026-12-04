import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A structure that describes a scheduled parameter event.
 */
export class AUParameterEvent{
    constructor();
    /**
     * @paramLabel next
     * @paramLabel eventSampleTime
     * @paramLabel eventType
     * @paramLabel reserved
     * @paramLabel rampDurationSampleFrames
     * @paramLabel parameterAddress
     * @paramLabel value
     */
    constructor(next: Swift.UnsafeMutablePointer<AudioToolbox.AURenderEvent>, eventSampleTime: Swift.Int64, eventType: AudioToolbox.AURenderEventType, reserved: [Swift.UInt8, Swift.UInt8, Swift.UInt8], rampDurationSampleFrames: Swift.UInt32, parameterAddress: Swift.UInt64, value: Swift.Float);
}