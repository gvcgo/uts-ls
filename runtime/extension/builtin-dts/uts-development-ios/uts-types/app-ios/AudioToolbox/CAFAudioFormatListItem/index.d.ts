import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFAudioFormatListItem{
    constructor();
    /**
     * @paramLabel mFormat
     * @paramLabel mChannelLayoutTag
     */
    constructor(mFormat: AudioToolbox.CAFAudioDescription, mChannelLayoutTag: Swift.UInt32);
}