import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export interface LibraryTrackSortProperties{
    /**
     * The title of the album the track appears on.
     */
    albumTitle: Swift.String
    /**
     * The artist’s name.
     */
    artistName: Swift.String
    /**
     * The disc number of the track.
     */
    discNumber: Swift.Int
    /**
     * The duration of the track.
     */
    duration: Swift.Double
    /**
     * The date when the user last played the track on this device.
     */
    lastPlayedDate: Foundation.Date
    /**
     * The date when the user added the track to the library.
     */
    libraryAddedDate: Foundation.Date
    /**
     * The number of times the user played the track.
     */
    playCount: Swift.Int
    /**
     * The title of the track.
     */
    title: Swift.String
    /**
     * The track’s number in the album’s track list.
     */
    trackNumber: Swift.Int
}