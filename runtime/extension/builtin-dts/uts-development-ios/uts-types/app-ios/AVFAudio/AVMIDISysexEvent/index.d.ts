import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a MIDI system exclusive message.
 */
export class AVMIDISysexEvent extends AVFAudio.AVMusicEvent{
    /**
     * Creates a system event with the data you specify.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * The size of the data that this event contains.
     */
    sizeInBytes: Swift.UInt32
    /**
     * Creates a system event with the data you specify.
     */
    constructor();
}