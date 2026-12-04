import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * An object that contains results for a catalog charts request.
 */
export class MusicCatalogChartsResponse{
    /**
     * A collection of charts that contain albums.
     */
    albumCharts: MusicKit.MusicCatalogChart<MusicKit.Album>[]
    /**
     * A collection of charts that contain music videos.
     */
    musicVideoCharts: MusicKit.MusicCatalogChart<MusicKit.MusicVideo>[]
    /**
     * A collection of charts that contain playlists.
     */
    playlistCharts: MusicKit.MusicCatalogChart<MusicKit.Playlist>[]
    /**
     * A collection of charts that contain songs.
     */
    songCharts: MusicKit.MusicCatalogChart<MusicKit.Song>[]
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