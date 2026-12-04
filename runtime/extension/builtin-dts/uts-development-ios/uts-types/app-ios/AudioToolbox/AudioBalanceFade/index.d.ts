import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Describes audio left/right balance and front/back fade values.
 */
export class AudioBalanceFade{
    /**
     * @paramLabel mLeftRightBalance
     * @paramLabel mBackFrontFade
     * @paramLabel mType
     * @paramLabel mChannelLayout
     */
    constructor(mLeftRightBalance: Swift.Float, mBackFrontFade: Swift.Float, mType: AudioToolbox.AudioBalanceFadeType, mChannelLayout: Swift.UnsafePointer<CoreAudioTypes.AudioChannelLayout>);
}