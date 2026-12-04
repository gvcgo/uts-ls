import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioOutputUnitMIDICallbacks{
    /**
     * @paramLabel userData
     * @paramLabel MIDIEventProc
     * @paramLabel MIDISysExProc
     */
    constructor(userData: Swift.UnsafeMutableRawPointer, MIDIEventProc: (param0: [Swift.UnsafeMutableRawPointer, Swift.UInt32, Swift.UInt32, Swift.UInt32, Swift.UInt32])=> void, MIDISysExProc: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafePointer<Swift.UInt8>, Swift.UInt32])=> void);
}