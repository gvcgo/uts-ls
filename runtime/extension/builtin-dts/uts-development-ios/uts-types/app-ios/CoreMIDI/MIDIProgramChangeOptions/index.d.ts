import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export class MIDIProgramChangeOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static bankValid: CoreMIDI.MIDIProgramChangeOptions
}