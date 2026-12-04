import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A 64-bit MIDI message.
 */
export class MIDIMessage_64{
    constructor();
    /**
     * @paramLabel word0
     * @paramLabel word1
     */
    constructor(word0: Swift.UInt32, word1: Swift.UInt32);
}