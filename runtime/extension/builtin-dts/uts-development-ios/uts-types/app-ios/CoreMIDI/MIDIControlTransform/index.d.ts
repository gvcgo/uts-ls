import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A structure that describes the transformation of MIDI control change events.
 */
export class MIDIControlTransform{
    constructor();
    /**
     * @paramLabel controlType
     * @paramLabel remappedControlType
     * @paramLabel controlNumber
     * @paramLabel transform
     * @paramLabel param
     */
    constructor(controlType: CoreMIDI.MIDITransformControlType, remappedControlType: CoreMIDI.MIDITransformControlType, controlNumber: Swift.UInt16, transform: CoreMIDI.MIDITransformType, param: Swift.Int16);
}