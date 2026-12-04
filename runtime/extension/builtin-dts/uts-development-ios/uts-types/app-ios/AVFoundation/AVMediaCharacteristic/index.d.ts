import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines media data characteristics.
 */
export class AVMediaCharacteristic{
    /**
     * Creates a media characteristic with a string value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a media characteristic with a string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A media characteristic that indicates that a track or media selection option includes visual content.
     */
    static visual: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a track or media selection option includes audible content.
     */
    static audible: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a track or media selection option includes legible content.
     */
    static legible: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a track or media selection option includes frame-based content.
     */
    static frameBased: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a track uses a wide-gamut color space.
     */
    static usesWideGamutColorSpace: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a track contains HDR video.
     */
    static containsHDRVideo: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a track contains an alpha channel.
     */
    static containsAlphaChannel: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates a track or media selection option includes content its author indicates is essential to the asset’s presentation.
     */
    static isMainProgramContent: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates a track or media selection option includes content its author indicates is auxiliary to the asset’s presentation.
     */
    static isAuxiliaryContent: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a track or media selection option contains original content.
     */
    static isOriginalContent: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a track or media selection option presents only forced subtitles.
     */
    static containsOnlyForcedSubtitles: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a media selection option includes legible content that transcribes spoken dialog.
     */
    static transcribesSpokenDialogForAccessibility: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a track or media selection option includes legible content in the language of its specified locale.
     */
    static describesMusicAndSoundForAccessibility: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates a track or media selection option provides legible content that’s edited for easy reading.
     */
    static easyToRead: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates the media includes audible content that describes the visual portion of the presentation.
     */
    static describesVideoForAccessibility: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a track or media selection option contains a language or dialect translation of the original content.
     */
    static languageTranslation: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a track or media selection option contains audio language or dialect translation of the original content.
     */
    static dubbedTranslation: AVFoundation.AVMediaCharacteristic
    /**
     * A media characteristic that indicates that a track or media selection option contains a language translation and verbal interpretation of spoken dialog.
     */
    static voiceOverTranslation: AVFoundation.AVMediaCharacteristic
}