import * as ObjectiveC from 'ObjectiveC';
import * as CoreMIDI from 'CoreMIDI';
import * as Swift from 'Swift';

/**
 * An object that provides the enabled and disabled profiles for a MIDI channel or port on a device.
 */
export class MIDICIProfileState extends ObjectiveC.NSObject{
    /**
     * The MIDI channel to which this state applies.
     */
    midiChannel: Swift.UInt8
    /**
     * The object’s enabled profiles.
     */
    enabledProfiles: CoreMIDI.MIDICIProfile[]
    /**
     * The object’s disabled profiles.
     */
    disabledProfiles: CoreMIDI.MIDICIProfile[]
    /**
     * Creates a new profile state object for the specified profiles.
     * @paramLabel channel
     * @paramLabel enabledProfiles
     * @paramLabel disabledProfiles
     */
    constructor(channel: Swift.UInt8, enabledProfiles: CoreMIDI.MIDICIProfile[], disabledProfiles: CoreMIDI.MIDICIProfile[]);
    /**
     * Creates a new profile state object for the specified profiles.
     * @paramLabel enabledProfiles
     * @paramLabel disabledProfiles
     */
    constructor(enabledProfiles: CoreMIDI.MIDICIProfile[], disabledProfiles: CoreMIDI.MIDICIProfile[]);
}