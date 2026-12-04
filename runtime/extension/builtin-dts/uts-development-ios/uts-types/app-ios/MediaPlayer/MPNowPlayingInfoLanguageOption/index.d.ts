import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A set of interfaces used to set the language option for the now-playing item.
 */
export class MPNowPlayingInfoLanguageOption extends ObjectiveC.NSObject{
    /**
     * Creates a single language option.
     * @paramLabel type
     * @paramLabel languageTag
     * @paramLabel characteristics
     * @paramLabel displayName
     * @paramLabel identifier
     */
    constructor(type: MediaPlayer.MPNowPlayingInfoLanguageOptionType, languageTag: Swift.String, characteristics: Swift.String[], displayName: Swift.String, identifier: Swift.String);
    /**
     * Returns a Boolean value that determines whether to use the best legible language option based on the system preferences.
     */
    isAutomaticLegibleLanguageOption(): Swift.Bool;
    /**
     * Returns a Boolean value that determines whether to use the best audible language option based on the system preferences.
     */
    isAutomaticAudibleLanguageOption(): Swift.Bool;
    /**
     * The type of language option.
     */
    languageOptionType: MediaPlayer.MPNowPlayingInfoLanguageOptionType
    /**
     * The abbreviated language code for the language option.
     */
    languageTag: Swift.String
    /**
     * The characteristics that describe the content of the language option.
     */
    languageOptionCharacteristics: Swift.String[]
    /**
     * The display name for a language option.
     */
    displayName: Swift.String
    /**
     * The unique identifier for the language option.
     */
    identifier: Swift.String
    /**
     * Creates a single language option.
     */
    constructor();
}