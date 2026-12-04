import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export interface LibraryArtistFilter{
    /**
     * The unique identifier for the artist.
     */
    id: MusicKit.MusicItemID
    /**
     * The artist’s associated genres.
     */
    genres: MusicKit.MusicItemCollection<MusicKit.Genre>
    /**
     * The artist’s associated playlists.
     */
    playlists: MusicKit.MusicItemCollection<MusicKit.Playlist>
    /**
     * The name of the artist.
     */
    name: Swift.String
}