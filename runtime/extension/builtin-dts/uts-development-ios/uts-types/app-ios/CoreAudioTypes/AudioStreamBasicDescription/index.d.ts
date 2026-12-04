import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * A structure that provides a format specification for a stream of audio.
 */
export class AudioStreamBasicDescription{
    /**
     * Creates a description with the specified values.
     */
    constructor();
    /**
     * Creates a description with the specified values.
     * @paramLabel mSampleRate
     * @paramLabel mFormatID
     * @paramLabel mFormatFlags
     * @paramLabel mBytesPerPacket
     * @paramLabel mFramesPerPacket
     * @paramLabel mBytesPerFrame
     * @paramLabel mChannelsPerFrame
     * @paramLabel mBitsPerChannel
     * @paramLabel mReserved
     */
    constructor(mSampleRate: Swift.Double, mFormatID: Swift.UInt32, mFormatFlags: Swift.UInt32, mBytesPerPacket: Swift.UInt32, mFramesPerPacket: Swift.UInt32, mBytesPerFrame: Swift.UInt32, mChannelsPerFrame: Swift.UInt32, mBitsPerChannel: Swift.UInt32, mReserved: Swift.UInt32);
}