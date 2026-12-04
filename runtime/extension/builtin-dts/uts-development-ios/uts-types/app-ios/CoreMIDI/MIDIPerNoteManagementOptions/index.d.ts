import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

export class MIDIPerNoteManagementOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static reset: CoreMIDI.MIDIPerNoteManagementOptions
    static detach: CoreMIDI.MIDIPerNoteManagementOptions
}