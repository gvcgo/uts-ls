import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Describes a MIDI metaevent such as lyric text, time signature, and so on.
 */
export class MIDIMetaEvent{
    constructor();
    /**
     * @paramLabel metaEventType
     * @paramLabel unused1
     * @paramLabel unused2
     * @paramLabel unused3
     * @paramLabel dataLength
     * @paramLabel data
     */
    constructor(metaEventType: Swift.UInt8, unused1: Swift.UInt8, unused2: Swift.UInt8, unused3: Swift.UInt8, dataLength: Swift.UInt32, data: (Swift.UInt8));
}