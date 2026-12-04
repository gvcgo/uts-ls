import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * A structure that specifies a channel layout in a file or in hardware.
 */
export class AudioChannelLayout{
    constructor();
    /**
     * @paramLabel mChannelLayoutTag
     * @paramLabel mChannelBitmap
     * @paramLabel mNumberChannelDescriptions
     * @paramLabel mChannelDescriptions
     */
    constructor(mChannelLayoutTag: Swift.UInt32, mChannelBitmap: CoreAudioTypes.AudioChannelBitmap, mNumberChannelDescriptions: Swift.UInt32, mChannelDescriptions: (CoreAudioTypes.AudioChannelDescription));
}