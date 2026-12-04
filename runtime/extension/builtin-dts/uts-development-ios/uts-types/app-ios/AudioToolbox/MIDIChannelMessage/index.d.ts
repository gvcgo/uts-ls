import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Describes a MIDI channel message.
 */
export class MIDIChannelMessage{
    constructor();
    /**
     * @paramLabel status
     * @paramLabel data1
     * @paramLabel data2
     * @paramLabel reserved
     */
    constructor(status: Swift.UInt8, data1: Swift.UInt8, data2: Swift.UInt8, reserved: Swift.UInt8);
}