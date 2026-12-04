import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A music item that represents a record label.
 */
export class RecordLabel{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: MusicKit.MusicItemID
    /**
     * The record label’s artwork.
     */
    artwork: MusicKit.Artwork
    /**
     * An abbreviated description to show inline or when the record label
 
appears alongside other content.
     */
    shortDescription: Swift.String
    /**
     * A description to show when the record label is prominently displayed.
     */
    standardDescription: Swift.String
    /**
     * The name of the record label.
     */
    name: Swift.String
    /**
     * The URL for the record label.
     */
    url: Foundation.URL
    /**
     * A collection of the most recent releases for the record label.
     */
    latestReleases: MusicKit.MusicItemCollection<MusicKit.Album>
    /**
     * A collection of top releases for the record label.
     */
    topReleases: MusicKit.MusicItemCollection<MusicKit.Album>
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