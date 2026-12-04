export * from "./EventType"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents MIDI meta event messages.
 */
export class AVMIDIMetaEvent extends AVFAudio.AVMusicEvent{
    /**
     * Creates an event with a MIDI meta event type and data.
     * @paramLabel type
     * @paramLabel data
     */
    constructor(type: AVFAudio.AVMIDIMetaEvent.EventType, data: Foundation.Data);
    /**
     * The type of meta event.
     */
    type: AVFAudio.AVMIDIMetaEvent.EventType
    /**
     * Creates an event with a MIDI meta event type and data.
     */
    constructor();
}