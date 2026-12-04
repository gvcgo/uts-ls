import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a MIDI pitch bend message.
 */
export class AVMIDIPitchBendEvent extends AVFAudio.AVMIDIChannelEvent{
    /**
     * Creates an event with a channel and pitch bend value.
     * @paramLabel channel
     * @paramLabel value
     */
    constructor(channel: Swift.UInt32, value: Swift.UInt32);
    /**
     * The value of the pitch bend event.
     */
    value: Swift.UInt32
    /**
     * Creates an event with a channel and pitch bend value.
     */
    constructor();
}