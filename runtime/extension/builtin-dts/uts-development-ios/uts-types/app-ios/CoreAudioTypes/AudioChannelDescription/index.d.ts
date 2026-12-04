import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * A structure that describes a channel of audio data.
 */
export class AudioChannelDescription{
    /**
     * Creates a channel description with a label, flags, and coordinates.
     */
    constructor();
    /**
     * Creates a channel description with a label, flags, and coordinates.
     * @paramLabel mChannelLabel
     * @paramLabel mChannelFlags
     * @paramLabel mCoordinates
     */
    constructor(mChannelLabel: Swift.UInt32, mChannelFlags: CoreAudioTypes.AudioChannelFlags, mCoordinates: [Swift.Float, Swift.Float, Swift.Float]);
}