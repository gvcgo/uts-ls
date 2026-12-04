import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export interface LibraryTrackFilter{
    /**
     * The unique identifier for the track.
     */
    id: MusicKit.MusicItemID
    /**
     * The track’s associated albums.
     */
    albums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * The track’s associated artists.
     */
    artists: MusicKit.MusicItemCollection<MusicKit.Artist>
    /**
     * The track’s associated genres.
     */
    genres: MusicKit.MusicItemCollection<MusicKit.Genre>
    /**
     * The title of the album the track appears on.
     */
    albumTitle: Swift.String
    /**
     * The artist’s name.
     */
    artistName: Swift.String
    /**
     * The title of the track.
     */
    title: Swift.String
}