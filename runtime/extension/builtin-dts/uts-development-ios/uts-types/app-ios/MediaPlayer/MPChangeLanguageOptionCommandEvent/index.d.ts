import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An event requesting a change in the language option.
 */
export class MPChangeLanguageOptionCommandEvent extends MediaPlayer.MPRemoteCommandEvent{
    /**
     * The requested language option to change.
     */
    languageOption: MediaPlayer.MPNowPlayingInfoLanguageOption
    /**
     * The extent of the language setting change.
     */
    setting: MediaPlayer.MPChangeLanguageOptionSetting
    constructor();
}