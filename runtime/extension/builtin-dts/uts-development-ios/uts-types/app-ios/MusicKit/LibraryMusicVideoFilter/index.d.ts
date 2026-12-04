import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

export interface LibraryMusicVideoFilter{
    /**
     * The unique identifier for the music video.
     */
    id: MusicKit.MusicItemID
    /**
     * The music video’s associated albums.
     */
    albums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * The music video’s associated artists.
     */
    artists: MusicKit.MusicItemCollection<MusicKit.Artist>
    /**
     * The music video’s associated genres.
     */
    genres: MusicKit.MusicItemCollection<MusicKit.Genre>
    /**
     * The title of the album the music video appears on.
     */
    albumTitle: Swift.String
    /**
     * The artist’s name.
     */
    artistName: Swift.String
    /**
     * The title of the music video.
     */
    title: Swift.String
}