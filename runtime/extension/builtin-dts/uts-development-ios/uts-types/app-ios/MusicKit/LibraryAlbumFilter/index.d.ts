import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export interface LibraryAlbumFilter{
    /**
     * The unique identifier for the album.
     */
    id: MusicKit.MusicItemID
    /**
     * A Boolean value that indicates whether the album is a compilation.
     */
    isCompilation: Swift.Bool
    /**
     * The album’s associated artists.
     */
    artists: MusicKit.MusicItemCollection<MusicKit.Artist>
    /**
     * The genres for the album.
     */
    genres: MusicKit.MusicItemCollection<MusicKit.Genre>
    /**
     * The title of the album.
     */
    title: Swift.String
    /**
     * The artist’s name.
     */
    artistName: Swift.String
}