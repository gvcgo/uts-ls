export * from "./TopResult"

import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * An object that contains results for a catalog search request.
 */
export class MusicCatalogSearchResponse{
    /**
     * A collection of albums.
     */
    albums: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * A collection of artists.
     */
    artists: MusicKit.MusicItemCollection<MusicKit.Artist>
    /**
     * A collection of curators.
     */
    curators: MusicKit.MusicItemCollection<MusicKit.Curator>
    /**
     * A collection of music videos.
     */
    musicVideos: MusicKit.MusicItemCollection<MusicKit.MusicVideo>
    /**
     * A collection of playlists.
     */
    playlists: MusicKit.MusicItemCollection<MusicKit.Playlist>
    /**
     * A collection of radio shows.
     */
    radioShows: MusicKit.MusicItemCollection<MusicKit.RadioShow>
    /**
     * A collection of record labels.
     */
    recordLabels: MusicKit.MusicItemCollection<MusicKit.RecordLabel>
    /**
     * A collection of songs.
     */
    songs: MusicKit.MusicItemCollection<MusicKit.Song>
    /**
     * A collection of stations.
     */
    stations: MusicKit.MusicItemCollection<MusicKit.Station>
    /**
     * A collection of top results.
     */
    topResults: MusicKit.MusicItemCollection<MusicKit.MusicCatalogSearchResponse.TopResult>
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
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
}