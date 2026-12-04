import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A structure that describes a MIDI-CI device.
 */
export class MIDICIDeviceIdentification{
    constructor();
    /**
     * @paramLabel manufacturer
     * @paramLabel family
     * @paramLabel modelNumber
     * @paramLabel revisionLevel
     * @paramLabel reserved
     */
    constructor(manufacturer: [Swift.UInt8, Swift.UInt8, Swift.UInt8], family: [Swift.UInt8, Swift.UInt8], modelNumber: [Swift.UInt8, Swift.UInt8], revisionLevel: [Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8], reserved: [Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8, Swift.UInt8]);
}