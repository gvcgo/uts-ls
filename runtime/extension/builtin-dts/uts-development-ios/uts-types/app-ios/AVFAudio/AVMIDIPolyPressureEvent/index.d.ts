import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a MIDI poly or key pressure event.
 */
export class AVMIDIPolyPressureEvent extends AVFAudio.AVMIDIChannelEvent{
    /**
     * Creates an event with a channel, MIDI key number, and a key pressure value.
     * @paramLabel channel
     * @paramLabel key
     * @paramLabel pressure
     */
    constructor(channel: Swift.UInt32, key: Swift.UInt32, pressure: Swift.UInt32);
    /**
     * The MIDI key number.
     */
    key: Swift.UInt32
    /**
     * The poly pressure value for the requested key.
     */
    pressure: Swift.UInt32
    /**
     * Creates an event with a channel, MIDI key number, and a key pressure value.
     */
    constructor();
}