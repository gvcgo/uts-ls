import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A structure that describes a scheduled MIDI event.
 */
export class AUMIDIEvent{
    constructor();
    /**
     * @paramLabel next
     * @paramLabel eventSampleTime
     * @paramLabel eventType
     * @paramLabel reserved
     * @paramLabel length
     * @paramLabel cable
     * @paramLabel data
     */
    constructor(next: Swift.UnsafeMutablePointer<AudioToolbox.AURenderEvent>, eventSampleTime: Swift.Int64, eventType: AudioToolbox.AURenderEventType, reserved: Swift.UInt8, length: Swift.UInt16, cable: Swift.UInt8, data: [Swift.UInt8, Swift.UInt8, Swift.UInt8]);
}