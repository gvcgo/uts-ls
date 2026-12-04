import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A grouped set of language options where only a single language option can be active at a time.
 */
export class MPNowPlayingInfoLanguageOptionGroup extends ObjectiveC.NSObject{
    /**
     * Creates a new language option group with the supplied language options.
     * @paramLabel languageOptions
     * @paramLabel defaultLanguageOption
     * @paramLabel allowEmptySelection
     */
    constructor(languageOptions: MediaPlayer.MPNowPlayingInfoLanguageOption[], defaultLanguageOption: MediaPlayer.MPNowPlayingInfoLanguageOption, allowEmptySelection: Swift.Bool);
    /**
     * The available language options for the group.
     */
    languageOptions: MediaPlayer.MPNowPlayingInfoLanguageOption[]
    /**
     * The default language option for the group.
     */
    defaultLanguageOption: MediaPlayer.MPNowPlayingInfoLanguageOption
    /**
     * A Boolean value indicating whether selecting a language option in the group is required at all times.
     */
    allowEmptySelection: Swift.Bool
    /**
     * Creates a new language option group with the supplied language options.
     */
    constructor();
}