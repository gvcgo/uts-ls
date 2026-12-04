import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Used for registering an input callback function with an audio unit.
 */
export class AURenderCallbackStruct{
    constructor();
    /**
     * @paramLabel inputProc
     * @paramLabel inputProcRefCon
     */
    constructor(inputProc: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.UInt32, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>])=> Swift.Int32, inputProcRefCon: Swift.UnsafeMutableRawPointer);
}