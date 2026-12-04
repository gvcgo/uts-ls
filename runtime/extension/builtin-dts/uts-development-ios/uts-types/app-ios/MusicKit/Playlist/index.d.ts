export * from "./Kind"
export * from "./Entry"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A music item that represents a playlist.
 */
export class Playlist{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: MusicKit.MusicItemID
    /**
     * The artwork for the playlist.
     */
    artwork: MusicKit.Artwork
    /**
     * The display name for the playlist’s curator.
     */
    curatorName: Swift.String
    /**
     * A Boolean value that indicates whether the playlist represents a popularity chart.
     */
    isChart: Swift.Bool
    /**
     * The kind of playlist.
     */
    kind: MusicKit.Playlist.Kind
    /**
     * The playlist’s most recent modification date.
     */
    lastModifiedDate: Foundation.Date
    /**
     * The date when the user last played the playlist on this device.
     */
    lastPlayedDate: Foundation.Date
    /**
     * The date when the user added the playlist to the library.
     */
    libraryAddedDate: Foundation.Date
    /**
     * The name of the playlist.
     */
    name: Swift.String
    /**
     * The parameters to use to play the tracks in the playlist.
     */
    playParameters: MusicKit.PlayParameters
    /**
     * An abbreviated description to show inline or when the playlist
 
appears alongside other content.
     */
    shortDescription: Swift.String
    /**
     * A description to show when the playlist is prominently displayed.
     */
    standardDescription: Swift.String
    /**
     * The URL for the playlist.
     */
    url: Foundation.URL
    /**
     * The playlist’s associated curator.
     */
    curator: MusicKit.Curator
    /**
     * The entries in the playlist
     */
    entries: MusicKit.MusicItemCollection<MusicKit.Playlist.Entry>
    /**
     * The playlist’s associated radio show.
     */
    radioShow: MusicKit.RadioShow
    /**
     * The tracks in the playlist.
     */
    tracks: MusicKit.MusicItemCollection<MusicKit.Track>
    /**
     * A collection of featured artists for this playlist.
     */
    featuredArtists: MusicKit.MusicItemCollection<MusicKit.Artist>
    /**
     * A collection of additional playlists by the same curator.
     */
    moreByCurator: MusicKit.MusicItemCollection<MusicKit.Playlist>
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