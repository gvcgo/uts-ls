import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * A structure that stores buffers to use in translation operations.
 */
export class AudioValueTranslation{
    /**
     * @paramLabel mInputData
     * @paramLabel mInputDataSize
     * @paramLabel mOutputData
     * @paramLabel mOutputDataSize
     */
    constructor(mInputData: Swift.UnsafeMutableRawPointer, mInputDataSize: Swift.UInt32, mOutputData: Swift.UnsafeMutableRawPointer, mOutputDataSize: Swift.UInt32);
}