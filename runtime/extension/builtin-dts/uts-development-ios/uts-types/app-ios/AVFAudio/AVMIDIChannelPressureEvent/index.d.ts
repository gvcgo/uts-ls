import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a MIDI channel pressure message.
 */
export class AVMIDIChannelPressureEvent extends AVFAudio.AVMIDIChannelEvent{
    /**
     * Creates a pressure event with a channel and pressure value.
     * @paramLabel channel
     * @paramLabel pressure
     */
    constructor(channel: Swift.UInt32, pressure: Swift.UInt32);
    /**
     * The MIDI channel pressure.
     */
    pressure: Swift.UInt32
    /**
     * Creates a pressure event with a channel and pressure value.
     */
    constructor();
}