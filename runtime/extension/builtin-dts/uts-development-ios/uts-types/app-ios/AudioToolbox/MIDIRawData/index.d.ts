import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Describes a MIDI system-exclusive (SysEx) message.
 */
export class MIDIRawData{
    constructor();
    /**
     * @paramLabel length
     * @paramLabel data
     */
    constructor(length: Swift.UInt32, data: (Swift.UInt8));
}