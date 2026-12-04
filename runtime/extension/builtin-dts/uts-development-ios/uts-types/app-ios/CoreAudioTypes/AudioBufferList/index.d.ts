import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * A structure that stores a variable-length array of audio buffers.
 */
export class AudioBufferList{
    /**
     * Creates an audio buffer list with audio buffers.
     */
    constructor();
    /**
     * Creates an audio buffer list with audio buffers.
     * @paramLabel mNumberBuffers
     * @paramLabel mBuffers
     */
    constructor(mNumberBuffers: Swift.UInt32, mBuffers: (CoreAudioTypes.AudioBuffer));
}