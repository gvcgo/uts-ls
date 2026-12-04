import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * The transformation of a single type of MIDI event.
 */
export class MIDITransform{
    constructor();
    /**
     * @paramLabel transform
     * @paramLabel param
     */
    constructor(transform: CoreMIDI.MIDITransformType, param: Swift.Int16);
}