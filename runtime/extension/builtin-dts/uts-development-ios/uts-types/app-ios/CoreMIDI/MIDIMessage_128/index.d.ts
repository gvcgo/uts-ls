import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A 128-bit MIDI message.
 */
export class MIDIMessage_128{
    constructor();
    /**
     * @paramLabel word0
     * @paramLabel word1
     * @paramLabel word2
     * @paramLabel word3
     */
    constructor(word0: Swift.UInt32, word1: Swift.UInt32, word2: Swift.UInt32, word3: Swift.UInt32);
}