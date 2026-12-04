export * from "./MessageType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a MIDI control change message.
 */
export class AVMIDIControlChangeEvent extends AVFAudio.AVMIDIChannelEvent{
    /**
     * Creates an event with a channel, control change type, and a value.
     * @paramLabel channel
     * @paramLabel messageType
     * @paramLabel value
     */
    constructor(channel: Swift.UInt32, messageType: AVFAudio.AVMIDIControlChangeEvent.MessageType, value: Swift.UInt32);
    /**
     * The type of control change message.
     */
    messageType: AVFAudio.AVMIDIControlChangeEvent.MessageType
    /**
     * The value of the control change event.
     */
    value: Swift.UInt32
    /**
     * Creates an event with a channel, control change type, and a value.
     */
    constructor();
}