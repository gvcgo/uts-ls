import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export interface LibraryArtistSortProperties{
    /**
     * The number of albums from this artist.
     */
    albumCount: Swift.Int
    /**
     * The date when the user added the artist to the library.
     */
    libraryAddedDate: Foundation.Date
    /**
     * The name of the artist.
     */
    name: Swift.String
}