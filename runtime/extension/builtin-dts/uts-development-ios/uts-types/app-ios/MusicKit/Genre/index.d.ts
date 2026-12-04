import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A music item that represents a genre.
 */
export class Genre{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: MusicKit.MusicItemID
    /**
     * The localized name of the genre.
     */
    name: Swift.String
    /**
     * The parent genre, if any.
     */
    parent: MusicKit.Genre
    /**
     * The date when the user added the genre to the library.
     */
    libraryAddedDate: Foundation.Date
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