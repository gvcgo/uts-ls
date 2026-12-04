import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export interface LibraryAlbumSortProperties{
    /**
     * The artist’s name.
     */
    artistName: Swift.String
    /**
     * The release date (or expected prerelease date) for the album.
     */
    releaseDate: Foundation.Date
    /**
     * The title of the album.
     */
    title: Swift.String
    /**
     * The number of tracks for the album.
     */
    trackCount: Swift.Int
    /**
     * The date when the user last played the album on this device.
     */
    lastPlayedDate: Foundation.Date
    /**
     * The date when the user added the album to the library.
     */
    libraryAddedDate: Foundation.Date
}