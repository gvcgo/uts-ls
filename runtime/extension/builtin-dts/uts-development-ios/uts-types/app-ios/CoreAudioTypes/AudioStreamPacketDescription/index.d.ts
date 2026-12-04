import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * A structure that describes a packet in a buffer of audio data.
 */
export class AudioStreamPacketDescription{
    constructor();
    /**
     * @paramLabel mStartOffset
     * @paramLabel mVariableFramesInPacket
     * @paramLabel mDataByteSize
     */
    constructor(mStartOffset: Swift.Int64, mVariableFramesInPacket: Swift.UInt32, mDataByteSize: Swift.UInt32);
}