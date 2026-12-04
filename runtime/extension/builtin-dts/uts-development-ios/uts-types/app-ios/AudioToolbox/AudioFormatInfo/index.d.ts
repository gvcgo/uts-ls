import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A specifier for the 
 property.
 */
export class AudioFormatInfo{
    /**
     * @paramLabel mASBD
     * @paramLabel mMagicCookie
     * @paramLabel mMagicCookieSize
     */
    constructor(mASBD: CoreAudioTypes.AudioStreamBasicDescription, mMagicCookie: Swift.UnsafeRawPointer, mMagicCookieSize: Swift.UInt32);
}