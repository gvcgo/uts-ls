import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents MIDI note on or off messages.
 */
export class AVMIDINoteEvent extends AVFAudio.AVMusicEvent{
    /**
     * Creates an event with a MIDI channel, key number, velocity, and duration.
     * @paramLabel channel
     * @paramLabel key
     * @paramLabel velocity
     * @paramLabel duration
     */
    constructor(channel: Swift.UInt32, key: Swift.UInt32, velocity: Swift.UInt32, duration: Swift.Double);
    /**
     * The MIDI channel.
     */
    channel: Swift.UInt32
    /**
     * The MIDI key number.
     */
    key: Swift.UInt32
    /**
     * The MIDI velocity.
     */
    velocity: Swift.UInt32
    /**
     * The duration for the note, in beats.
     */
    duration: Swift.Double
    /**
     * Creates an event with a MIDI channel, key number, velocity, and duration.
     */
    constructor();
}