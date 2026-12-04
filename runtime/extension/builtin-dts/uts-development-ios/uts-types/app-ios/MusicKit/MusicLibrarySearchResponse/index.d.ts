export * from "./TopResult"

import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * An object that contains results for a library search request.
 */
export class MusicLibrarySearchResponse{
    /**
     * A collection of albums.
     */
    albums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * A collection of artists.
     */
    artists: MusicKit.MusicItemCollection<MusicKit.Artist>
    /**
     * A collection of music videos.
     */
    musicVideos: MusicKit.MusicItemCollection<MusicKit.MusicVideo>
    /**
     * A collection of playlists.
     */
    playlists: MusicKit.MusicItemCollection<MusicKit.Playlist>
    /**
     * A collection of songs.
     */
    songs: MusicKit.MusicItemCollection<MusicKit.Song>
    /**
     * A collection of top results.
     */
    topResults: MusicKit.MusicItemCollection<MusicKit.MusicLibrarySearchResponse.TopResult>
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
}