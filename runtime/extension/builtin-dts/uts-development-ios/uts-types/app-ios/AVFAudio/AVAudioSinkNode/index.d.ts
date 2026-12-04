import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that receives audio data.
 */
export class AVAudioSinkNode extends AVFAudio.AVAudioNode{
    /**
     * Creates an audio sink node with a block that receives audio data.
     * @paramLabel receiverBlock
     */
    constructor(receiverBlock: (param0: [Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.UnsafePointer<CoreAudioTypes.AudioBufferList>])=> Swift.Int32);
}