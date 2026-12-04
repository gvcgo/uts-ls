import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as Swift from 'Swift';

/**
 * A type that represents tag classes.
 */
export class UTTagClass{
    /**
     * Returns the raw value of the tag class.
     */
    rawValue: Swift.String
    /**
     * Decodes a tag class from the provided decoder.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    /**
     * A type property that returns the tag class used to map a type to a filename extension.
     */
    static filenameExtension: UniformTypeIdentifiers.UTTagClass
    /**
     * A type property that returns the tag class used to map a type to a MIME type.
     */
    static mimeType: UniformTypeIdentifiers.UTTagClass
    /**
     * Hashes the essential components of the tag class by feeding them into a hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * A textual description of the tag class.
     */
    description: Swift.String
    /**
     * A textual description of the tag class, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Encodes the tag class using the provided encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * Decodes a tag class from the provided decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}