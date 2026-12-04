import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export interface LibraryMusicVideoSortProperties{
    /**
     * The title of the album the music video appears on.
     */
    albumTitle: Swift.String
    /**
     * The artist’s name.
     */
    artistName: Swift.String
    /**
     * The duration of the music video.
     */
    duration: Swift.Double
    /**
     * The date when the user last played the music video on this device.
     */
    lastPlayedDate: Foundation.Date
    /**
     * The date when the user added the music video to the library.
     */
    libraryAddedDate: Foundation.Date
    /**
     * The number of times the user played the music video.
     */
    playCount: Swift.Int
    /**
     * The title of the music video.
     */
    title: Swift.String
    /**
     * The music video’s number in the album’s track list.
     */
    trackNumber: Swift.Int
}