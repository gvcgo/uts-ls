import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';

/**
 * A base class for all MIDI messages that operate on a single MIDI channel.
 */
export class AVMIDIChannelEvent extends AVFAudio.AVMusicEvent{
    /**
     * The MIDI channel.
     */
    channel: Swift.UInt32
    constructor();
}