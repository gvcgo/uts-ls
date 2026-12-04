import * as MusicKit from 'MusicKit';
import * as Swift from 'Swift';

/**
 * An object that represents editorial notes.
 */
export class EditorialNotes{
    /**
     * Abbreviated notes that display inline or when the content
 
appears alongside other content.
     */
    short: Swift.String
    /**
     * Notes that appear when the content displays prominently.
     */
    standard: Swift.String
    /**
     * The name for the editorial notes.
     */
    name: Swift.String
    /**
     * The tag line for the editorial notes.
     */
    tagline: Swift.String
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