import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A specifier for the 
 property, including the codec to use.
 */
export class ExtendedAudioFormatInfo{
    constructor();
    /**
     * @paramLabel mASBD
     * @paramLabel mMagicCookie
     * @paramLabel mMagicCookieSize
     * @paramLabel mClassDescription
     */
    constructor(mASBD: CoreAudioTypes.AudioStreamBasicDescription, mMagicCookie: Swift.UnsafeRawPointer, mMagicCookieSize: Swift.UInt32, mClassDescription: CoreAudioTypes.AudioClassDescription);
}