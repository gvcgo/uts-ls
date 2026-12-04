import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * The supported channel bitmaps to use when defining channel layouts.
 */
export class AudioChannelBitmap{
    /**
     * Creates an audio channel bitmap.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * The left channel.
     */
    static bit_Left: CoreAudioTypes.AudioChannelBitmap
    /**
     * The right channel.
     */
    static bit_Right: CoreAudioTypes.AudioChannelBitmap
    /**
     * The center channel.
     */
    static bit_Center: CoreAudioTypes.AudioChannelBitmap
    /**
     * The Low Frequency Effects (LFE) screen channel.
     */
    static bit_LFEScreen: CoreAudioTypes.AudioChannelBitmap
    /**
     * The left surround channel.
     */
    static bit_LeftSurround: CoreAudioTypes.AudioChannelBitmap
    /**
     * The rIght surround channel.
     */
    static bit_RightSurround: CoreAudioTypes.AudioChannelBitmap
    /**
     * The left center channel.
     */
    static bit_LeftCenter: CoreAudioTypes.AudioChannelBitmap
    /**
     * The right center channel.
     */
    static bit_RightCenter: CoreAudioTypes.AudioChannelBitmap
    /**
     * The center surround channel.
     */
    static bit_CenterSurround: CoreAudioTypes.AudioChannelBitmap
    /**
     * The left surround direct channel.
     */
    static bit_LeftSurroundDirect: CoreAudioTypes.AudioChannelBitmap
    /**
     * The right surround direct channel.
     */
    static bit_RightSurroundDirect: CoreAudioTypes.AudioChannelBitmap
    /**
     * The top center surround channel.
     */
    static bit_TopCenterSurround: CoreAudioTypes.AudioChannelBitmap
    /**
     * The vertical height left channel.
     */
    static bit_VerticalHeightLeft: CoreAudioTypes.AudioChannelBitmap
    /**
     * The vertical height center channel.
     */
    static bit_VerticalHeightCenter: CoreAudioTypes.AudioChannelBitmap
    /**
     * The vertical height right channel.
     */
    static bit_VerticalHeightRight: CoreAudioTypes.AudioChannelBitmap
    /**
     * The top-back left channel.
     */
    static bit_TopBackLeft: CoreAudioTypes.AudioChannelBitmap
    /**
     * The top-back center channel.
     */
    static bit_TopBackCenter: CoreAudioTypes.AudioChannelBitmap
    /**
     * The top-back right channel.
     */
    static bit_TopBackRight: CoreAudioTypes.AudioChannelBitmap
    /**
     * The left-top front channel.
     */
    static bit_LeftTopFront: CoreAudioTypes.AudioChannelBitmap
    /**
     * The top-front center channel.
     */
    static bit_CenterTopFront: CoreAudioTypes.AudioChannelBitmap
    /**
     * The top-front front channel.
     */
    static bit_RightTopFront: CoreAudioTypes.AudioChannelBitmap
    /**
     * The left-top middle channel.
     */
    static bit_LeftTopMiddle: CoreAudioTypes.AudioChannelBitmap
    /**
     * The top-middle center channel.
     */
    static bit_CenterTopMiddle: CoreAudioTypes.AudioChannelBitmap
    /**
     * The top-middle right channel.
     */
    static bit_RightTopMiddle: CoreAudioTypes.AudioChannelBitmap
    /**
     * The left-top rear channel.
     */
    static bit_LeftTopRear: CoreAudioTypes.AudioChannelBitmap
    /**
     * The top-right center channel.
     */
    static bit_CenterTopRear: CoreAudioTypes.AudioChannelBitmap
    /**
     * The top-rear right channel.
     */
    static bit_RightTopRear: CoreAudioTypes.AudioChannelBitmap
}