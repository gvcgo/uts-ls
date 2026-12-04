import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that supplies audio data.
 */
export class AVAudioSourceNode extends AVFAudio.AVAudioNode{
    /**
     * Creates an audio source node with the audio format and a block that supplies audio data.
     * @paramLabel renderBlock
     */
    constructor(renderBlock: (param0: [Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>])=> Swift.Int32);
    /**
     * Creates an audio source node with the audio format and a block that supplies audio data.
     * @paramLabel format
     * @paramLabel renderBlock
     */
    constructor(format: AVFAudio.AVAudioFormat, renderBlock: (param0: [Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>])=> Swift.Int32);
}