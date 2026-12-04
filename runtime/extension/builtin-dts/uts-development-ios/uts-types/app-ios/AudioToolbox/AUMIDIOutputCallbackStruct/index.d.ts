import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * The callback function and custom data for an audio unit that provides MIDI output.
 */
export class AUMIDIOutputCallbackStruct{
    /**
     * @paramLabel midiOutputCallback
     * @paramLabel userData
     */
    constructor(midiOutputCallback: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.UnsafePointer<CoreMIDI.MIDIPacketList>])=> Swift.Int32, userData: Swift.UnsafeMutableRawPointer);
}