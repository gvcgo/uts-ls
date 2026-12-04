import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents music devices or remote instruments.
 */
export class AVAudioUnitMIDIInstrument extends AVFAudio.AVAudioUnit{
    /**
     * Creates a MIDI instrument audio unit with the component description you specify.
     * @paramLabel audioComponentDescription
     */
    constructor(audioComponentDescription: AudioToolbox.AudioComponentDescription);
    /**
     * Sends a MIDI Note On event to the instrument.
     * @paramLabel _
     * @paramLabel withVelocity
     * @paramLabel onChannel
     */
    startNote(param1: Swift.UInt8, withVelocity: Swift.UInt8, onChannel: Swift.UInt8): void;
    /**
     * Sends a MIDI Note Off event to the instrument.
     * @paramLabel _
     * @paramLabel onChannel
     */
    stopNote(param1: Swift.UInt8, onChannel: Swift.UInt8): void;
    /**
     * Sends a MIDI controller event to the instrument.
     * @paramLabel _
     * @paramLabel withValue
     * @paramLabel onChannel
     */
    sendController(param1: Swift.UInt8, withValue: Swift.UInt8, onChannel: Swift.UInt8): void;
    /**
     * Sends a MIDI Pitch Bend event to the instrument.
     * @paramLabel _
     * @paramLabel onChannel
     */
    sendPitchBend(param1: Swift.UInt16, onChannel: Swift.UInt8): void;
    /**
     * Sends a MIDI Polyphonic key pressure event to the instrument.
     * @paramLabel _
     * @paramLabel onChannel
     */
    sendPressure(param1: Swift.UInt8, onChannel: Swift.UInt8): void;
    /**
     * Sends a MIDI Polyphonic key pressure event to the instrument.
     * @paramLabel forKey
     * @paramLabel withValue
     * @paramLabel onChannel
     */
    sendPressure(forKey: Swift.UInt8, withValue: Swift.UInt8, onChannel: Swift.UInt8): void;
    /**
     * Sends MIDI Program Change and Bank Select events to the instrument.
     * @paramLabel _
     * @paramLabel onChannel
     */
    sendProgramChange(param1: Swift.UInt8, onChannel: Swift.UInt8): void;
    /**
     * Sends MIDI Program Change and Bank Select events to the instrument.
     * @paramLabel _
     * @paramLabel bankMSB
     * @paramLabel bankLSB
     * @paramLabel onChannel
     */
    sendProgramChange(param1: Swift.UInt8, bankMSB: Swift.UInt8, bankLSB: Swift.UInt8, onChannel: Swift.UInt8): void;
    /**
     * Sends a MIDI event which contains two data bytes to the instrument.
     * @paramLabel _
     * @paramLabel data1
     * @paramLabel data2
     */
    sendMIDIEvent(param1: Swift.UInt8, data1: Swift.UInt8, data2: Swift.UInt8): void;
    /**
     * Sends a MIDI event which contains two data bytes to the instrument.
     * @paramLabel _
     * @paramLabel data1
     */
    sendMIDIEvent(param1: Swift.UInt8, data1: Swift.UInt8): void;
    /**
     * Sends a MIDI System Exclusive event to the instrument.
     * @paramLabel _
     */
    sendMIDISysExEvent(param1: Foundation.Data): void;
    /**
     * Sends a MIDI event list to the instrument.
     * @paramLabel _
     */
    send(param1: Swift.UnsafePointer<CoreMIDI.MIDIEventList>): void;
    /**
     * Creates a MIDI instrument audio unit with the component description you specify.
     */
    constructor();
}