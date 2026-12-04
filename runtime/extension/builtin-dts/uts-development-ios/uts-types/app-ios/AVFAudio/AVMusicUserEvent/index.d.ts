import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a custom user message.
 */
export class AVMusicUserEvent extends AVFAudio.AVMusicEvent{
    /**
     * Creates a user event with the data you specify.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * The size of the data that the user event represents.
     */
    sizeInBytes: Swift.UInt32
    /**
     * Creates a user event with the data you specify.
     */
    constructor();
}