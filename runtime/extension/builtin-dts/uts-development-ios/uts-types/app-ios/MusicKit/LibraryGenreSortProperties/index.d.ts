import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export interface LibraryGenreSortProperties{
    /**
     * The date when the user added the genre to the library.
     */
    libraryAddedDate: Foundation.Date
    /**
     * The localized name of the genre.
     */
    name: Swift.String
}