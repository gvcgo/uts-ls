import * as CarPlay from 'CarPlay';

/**
 * The methods for responding to the user interacting with the Now Playing template.
 */
export interface CPNowPlayingTemplateObserver<CPNowPlayingTemplateObserver> extends NSObjectProtocol{
    /**
     * Tells the observer that the user tapped the Up Next button.
     * @paramLabel _
     */
    nowPlayingTemplateUpNextButtonTapped<CPNowPlayingTemplateObserver>(param1: CarPlay.CPNowPlayingTemplate): void;
    /**
     * Tells the observer that the user tapped the Album-Artist button.
     * @paramLabel _
     */
    nowPlayingTemplateAlbumArtistButtonTapped<CPNowPlayingTemplateObserver>(param1: CarPlay.CPNowPlayingTemplate): void;
}