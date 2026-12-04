import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A structure holding magic cookie information needed by some codecs.
 */
export class AudioCodecMagicCookieInfo{
    constructor();
    /**
     * @paramLabel mMagicCookieSize
     * @paramLabel mMagicCookie
     */
    constructor(mMagicCookieSize: Swift.UInt32, mMagicCookie: Swift.UnsafeRawPointer);
}