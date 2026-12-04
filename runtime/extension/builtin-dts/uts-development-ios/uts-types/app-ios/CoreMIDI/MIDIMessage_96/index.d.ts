import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A 96-bit MIDI message.
 */
export class MIDIMessage_96{
    constructor();
    /**
     * @paramLabel word0
     * @paramLabel word1
     * @paramLabel word2
     */
    constructor(word0: Swift.UInt32, word1: Swift.UInt32, word2: Swift.UInt32);
}