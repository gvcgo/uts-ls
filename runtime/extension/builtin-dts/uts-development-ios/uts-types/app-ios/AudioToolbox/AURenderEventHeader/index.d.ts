import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * The common header for a render event.
 */
export class AURenderEventHeader{
    constructor();
    /**
     * @paramLabel next
     * @paramLabel eventSampleTime
     * @paramLabel eventType
     * @paramLabel reserved
     */
    constructor(next: Swift.UnsafeMutablePointer<AudioToolbox.AURenderEvent>, eventSampleTime: Swift.Int64, eventType: AudioToolbox.AURenderEventType, reserved: Swift.UInt8);
}