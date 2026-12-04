import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * An object that represents a unique identifier for a music item.
 */
export class MusicItemID{
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.String);
    /**
     * The corresponding value of the raw type.
     */
    rawValue: Swift.String
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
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
}