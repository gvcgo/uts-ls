import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * Represents a value from the 
 property.
 */
export class AudioFormatListItem{
    constructor();
    /**
     * @paramLabel mASBD
     * @paramLabel mChannelLayoutTag
     */
    constructor(mASBD: CoreAudioTypes.AudioStreamBasicDescription, mChannelLayoutTag: Swift.UInt32);
}