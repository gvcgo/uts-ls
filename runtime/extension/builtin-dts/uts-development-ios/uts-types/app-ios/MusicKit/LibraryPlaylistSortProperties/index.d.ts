import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export interface LibraryPlaylistSortProperties{
    /**
     * The date when the user last played the playlist on this device.
     */
    lastPlayedDate: Foundation.Date
    /**
     * The date when the user added the playlist to the library.
     */
    libraryAddedDate: Foundation.Date
    /**
     * The name of the playlist.
     */
    name: Swift.String
}