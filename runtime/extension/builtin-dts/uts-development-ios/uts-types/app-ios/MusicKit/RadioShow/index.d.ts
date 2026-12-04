import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A music item that represents a radio show.
 */
export class RadioShow{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: MusicKit.MusicItemID
    /**
     * The radio show artwork.
     */
    artwork: MusicKit.Artwork
    /**
     * The notes about the radio show that appear in the Music catalog.
     */
    editorialNotes: MusicKit.EditorialNotes
    /**
     * The name of the host for the radio show.
     */
    hostName: Swift.String
    /**
     * The name of the radio show.
     */
    name: Swift.String
    /**
     * The URL for the radio show.
     */
    url: Foundation.URL
    /**
     * The radio show’s associated playlists.
     */
    playlists: MusicKit.MusicItemCollection<MusicKit.Playlist>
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