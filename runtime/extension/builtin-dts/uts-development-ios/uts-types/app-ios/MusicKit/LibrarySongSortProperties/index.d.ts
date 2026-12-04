import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export interface LibrarySongSortProperties{
    /**
     * The title of the album the song appears on.
     */
    albumTitle: Swift.String
    /**
     * The artist’s name.
     */
    artistName: Swift.String
    /**
     * The name of the song’s composer.
     */
    composerName: Swift.String
    /**
     * The disc number of the song.
     */
    discNumber: Swift.Int
    /**
     * The duration of the song.
     */
    duration: Swift.Double
    /**
     * The date when the user last played the song on this device.
     */
    lastPlayedDate: Foundation.Date
    /**
     * The date when the user added the song to the library.
     */
    libraryAddedDate: Foundation.Date
    /**
     * The number of times the user played the song.
     */
    playCount: Swift.Int
    /**
     * The title of the song.
     */
    title: Swift.String
    /**
     * The song’s number in the album’s track list.
     */
    trackNumber: Swift.Int
}