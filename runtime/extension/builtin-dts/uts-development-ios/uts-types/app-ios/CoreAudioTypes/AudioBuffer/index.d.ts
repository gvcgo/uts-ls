import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * A structure that holds a buffer of audio data.
 */
export class AudioBuffer{
    /**
     * Creates an audio buffer with audio data.
     */
    constructor();
    /**
     * Creates an audio buffer with audio data.
     * @paramLabel mNumberChannels
     * @paramLabel mDataByteSize
     * @paramLabel mData
     */
    constructor(mNumberChannels: Swift.UInt32, mDataByteSize: Swift.UInt32, mData: Swift.UnsafeMutableRawPointer);
}