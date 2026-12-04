import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A shared system template that displays Now Playing information.
 */
export class CPNowPlayingTemplate extends CarPlay.CPTemplate{
    /**
     * The Now Playing template the system provides.
     */
    static shared: CarPlay.CPNowPlayingTemplate
    /**
     * Registers an observer that receives Now Playing template events.
     * @paramLabel _
     */
    add(param1: CarPlay.CPNowPlayingTemplateObserver): void;
    /**
     * Removes an observer from receiving Now Playing template events.
     * @paramLabel _
     */
    remove(param1: CarPlay.CPNowPlayingTemplateObserver): void;
    /**
     * The Now Playing template’s playback control buttons.
     */
    nowPlayingButtons: CarPlay.CPNowPlayingButton[]
    /**
     * A Boolean value that manages the display of the Up Next button.
     */
    isUpNextButtonEnabled: Swift.Bool
    /**
     * The title for the Up Next button.
     */
    upNextTitle: Swift.String
    /**
     * A Boolean value that indicates whether the album and artist string is a button. 
     */
    isAlbumArtistButtonEnabled: Swift.Bool
    /**
     * Updates the playback control buttons the template displays.
     * @paramLabel _
     */
    updateNowPlayingButtons(param1: CarPlay.CPNowPlayingButton[]): void;
}