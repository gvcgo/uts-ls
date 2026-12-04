import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * A structure that describes an audio codec.
 */
export class AudioClassDescription{
    /**
     * Creates an audio class description for the type, subtype, and manufacturer.
     */
    constructor();
    /**
     * Creates an audio class description for the type, subtype, and manufacturer.
     * @paramLabel mType
     * @paramLabel mSubType
     * @paramLabel mManufacturer
     */
    constructor(mType: Swift.UInt32, mSubType: Swift.UInt32, mManufacturer: Swift.UInt32);
}