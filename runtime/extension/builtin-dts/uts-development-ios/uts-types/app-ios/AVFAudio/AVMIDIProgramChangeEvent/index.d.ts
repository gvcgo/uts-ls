import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a MIDI program or patch change message.
 */
export class AVMIDIProgramChangeEvent extends AVFAudio.AVMIDIChannelEvent{
    /**
     * Creates a program change event with a channel and program number.
     * @paramLabel channel
     * @paramLabel programNumber
     */
    constructor(channel: Swift.UInt32, programNumber: Swift.UInt32);
    /**
     * The MIDI program number.
     */
    programNumber: Swift.UInt32
    /**
     * Creates a program change event with a channel and program number.
     */
    constructor();
}