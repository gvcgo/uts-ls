import * as ObjectiveC from 'ObjectiveC';
import * as CoreMIDI from 'CoreMIDI';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A mapping of MIDI messages to specific sounds and synthesis behaviors, such as General MIDI, a drawbar organ, and so on.
 */
export class MIDICIProfile extends ObjectiveC.NSObject{
    /**
     * A string that describes the profile.
     */
    name: Swift.String
    /**
     * The unique five-byte profile identifier that represents the profile.
     */
    profileID: Foundation.Data
    /**
     * Creates a named MIDI profile for the specified data.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Creates a named MIDI profile for the specified data.
     * @paramLabel data
     * @paramLabel name
     */
    constructor(data: Foundation.Data, name: Swift.String);
}