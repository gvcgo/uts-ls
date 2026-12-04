import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a custom extension of a MIDI note on event.
 */
export class AVExtendedNoteOnEvent extends AVFAudio.AVMusicEvent{
    /**
     * Creates a note on event with the default instrument.
     * @paramLabel midiNote
     * @paramLabel velocity
     * @paramLabel groupID
     * @paramLabel duration
     */
    constructor(midiNote: Swift.Float, velocity: Swift.Float, groupID: Swift.UInt32, duration: Swift.Double);
    /**
     * Creates a note on event with the default instrument.
     * @paramLabel midiNote
     * @paramLabel velocity
     * @paramLabel instrumentID
     * @paramLabel groupID
     * @paramLabel duration
     */
    constructor(midiNote: Swift.Float, velocity: Swift.Float, instrumentID: Swift.UInt32, groupID: Swift.UInt32, duration: Swift.Double);
    /**
     * The MIDI note number.
     */
    midiNote: Swift.Float
    /**
     * The MDI velocity.
     */
    velocity: Swift.Float
    /**
     * The instrument identifier.
     */
    instrumentID: Swift.UInt32
    /**
     * The audio unit channel that handles the event.
     */
    groupID: Swift.UInt32
    /**
     * The duration of the event, in beats.
     */
    duration: Swift.Double
    /**
     * Creates a note on event with the default instrument.
     */
    constructor();
    /**
     * A constant that represents the default instrument identifier.
     */
    static defaultInstrument: Swift.UInt32
}