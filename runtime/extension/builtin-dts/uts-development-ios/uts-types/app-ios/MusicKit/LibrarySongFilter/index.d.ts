import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export interface LibrarySongFilter{
    /**
     * The unique identifier for the song.
     */
    id: MusicKit.MusicItemID
    /**
     * The song’s associated albums.
     */
    albums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * The song’s associated artists.
     */
    artists: MusicKit.MusicItemCollection<MusicKit.Artist>
    /**
     * The song’s associated genres.
     */
    genres: MusicKit.MusicItemCollection<MusicKit.Genre>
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
     * The title of the song.
     */
    title: Swift.String
}