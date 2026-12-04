import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export interface LibraryGenreFilter{
    /**
     * The unique identifier for the genre.
     */
    id: MusicKit.MusicItemID
    /**
     * The localized name of the genre.
     */
    name: Swift.String
}