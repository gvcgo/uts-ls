import * as Swift from 'Swift';
import * as Self from 'Self';

export interface RawRepresentable{
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel rawValue
     */
    constructor<RawRepresentable>(rawValue: Self.RawValue);
    /**
     * The corresponding value of the raw type.
     */
    rawValue: Self.RawValue
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder, when the type’s 
 
is 
.
     * @paramLabel to
     */
    encode<RawRepresentable>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel from
     */
    constructor<RawRepresentable>(from: Swift.Decoder);
    codingKey: Swift.CodingKey
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel codingKey
     */
    constructor<RawRepresentable, T>(codingKey: T);
    codingKey: Swift.CodingKey
    /**
     * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
     * @paramLabel codingKey
     */
    constructor<RawRepresentable, T>(codingKey: T);
    hashValue: Swift.Int
    /**
     * @paramLabel into
     */
    hash<RawRepresentable, Self.RawValue>(into: Swift.Hasher): void;
}