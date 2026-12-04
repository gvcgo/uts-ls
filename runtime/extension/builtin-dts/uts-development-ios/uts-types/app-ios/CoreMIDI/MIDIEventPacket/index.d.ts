export * from "./Builder"
export * from "./WordCollection"
export * from "./WordSequence"

import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A series of simultaneous MIDI events in Universal MIDI Packets (UMP) format.
 */
export class MIDIEventPacket{
    constructor();
    /**
     * @paramLabel timeStamp
     * @paramLabel wordCount
     * @paramLabel words
     */
    constructor(timeStamp: Swift.UInt64, wordCount: Swift.UInt32, words: [Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32]);
}