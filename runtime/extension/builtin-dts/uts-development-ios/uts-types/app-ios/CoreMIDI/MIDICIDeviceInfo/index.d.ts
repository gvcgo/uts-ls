import * as ObjectiveC from 'ObjectiveC';
import * as CoreMIDI from 'CoreMIDI';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that provides basic information about a MIDI-CI device.
 */
export class MIDICIDeviceInfo extends ObjectiveC.NSObject{
    /**
     * The MIDI System Exclusive (SysEx) ID of the device manufacturer.
     */
    manufacturerID: Foundation.Data
    /**
     * The family to which the device belongs.
     */
    family: Foundation.Data
    /**
     * The model number of the device.
     */
    modelNumber: Foundation.Data
    /**
     * The revision number of the device model number.
     */
    revisionLevel: Foundation.Data
    /**
     * The MIDI destination the device’s MIDI entity uses for capability inquiries.
     */
    midiDestination: Swift.UInt32
    /**
     * Creates a new device information instance.
     * @paramLabel destination
     * @paramLabel manufacturer
     * @paramLabel family
     * @paramLabel model
     * @paramLabel revision
     */
    constructor(destination: Swift.UInt32, manufacturer: Foundation.Data, family: Foundation.Data, model: Foundation.Data, revision: Foundation.Data);
}