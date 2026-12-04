import * as Self from 'Self';
import * as Swift from 'Swift';

export interface KeyedDecodingContainerProtocol<Self.Key>{
    /**
     * The path of coding keys taken to get to this point in decoding.
     */
    codingPath: Swift.CodingKey[]
    /**
     * All the keys the 
 has for this container.
     */
    allKeys: Self.Key[]
    /**
     * Returns a Boolean value indicating whether the decoder contains a value
 
associated with the given key.
     * @paramLabel _
     */
    contains<KeyedDecodingContainerProtocol>(param1: Self.Key): Swift.Bool;
    /**
     * Decodes a null value for the given key.
     * @paramLabel forKey
     */
    decodeNil<KeyedDecodingContainerProtocol>(forKey: Self.Key): Swift.Bool;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.Bool, forKey: Self.Key): Swift.Bool;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.String, forKey: Self.Key): Swift.String;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.Double, forKey: Self.Key): Swift.Double;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.Float, forKey: Self.Key): Swift.Float;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.Int, forKey: Self.Key): Swift.Int;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.Int8, forKey: Self.Key): Swift.Int8;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.Int16, forKey: Self.Key): Swift.Int16;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.Int32, forKey: Self.Key): Swift.Int32;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.Int64, forKey: Self.Key): Swift.Int64;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.UInt, forKey: Self.Key): Swift.UInt;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.UInt8, forKey: Self.Key): Swift.UInt8;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.UInt16, forKey: Self.Key): Swift.UInt16;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.UInt32, forKey: Self.Key): Swift.UInt32;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol>(param1: Swift.UInt64, forKey: Self.Key): Swift.UInt64;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<KeyedDecodingContainerProtocol, T>(param1: T, forKey: Self.Key): T;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Bool, forKey: Self.Key): Swift.Bool;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.String, forKey: Self.Key): Swift.String;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Double, forKey: Self.Key): Swift.Double;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Float, forKey: Self.Key): Swift.Float;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Int, forKey: Self.Key): Swift.Int;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Int8, forKey: Self.Key): Swift.Int8;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Int16, forKey: Self.Key): Swift.Int16;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Int32, forKey: Self.Key): Swift.Int32;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Int64, forKey: Self.Key): Swift.Int64;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.UInt, forKey: Self.Key): Swift.UInt;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.UInt8, forKey: Self.Key): Swift.UInt8;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.UInt16, forKey: Self.Key): Swift.UInt16;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.UInt32, forKey: Self.Key): Swift.UInt32;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.UInt64, forKey: Self.Key): Swift.UInt64;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol, T>(param1: T, forKey: Self.Key): T;
    /**
     * @paramLabel keyedBy
     * @paramLabel forKey
     */
    nestedContainer<KeyedDecodingContainerProtocol, NestedKey>(keyedBy: NestedKey, forKey: Self.Key): Swift.KeyedDecodingContainer<NestedKey>;
    /**
     * Returns the data stored for the given key as represented in an unkeyed
 
container.
     * @paramLabel forKey
     */
    nestedUnkeyedContainer<KeyedDecodingContainerProtocol>(forKey: Self.Key): Swift.UnkeyedDecodingContainer;
    /**
     * Returns a 
 instance for decoding 
 from the container
 
associated with the given key.
     */
    superDecoder<KeyedDecodingContainerProtocol>(): Swift.Decoder;
    /**
     * Returns a 
 instance for decoding 
 from the container
 
associated with the given key.
     * @paramLabel forKey
     */
    superDecoder<KeyedDecodingContainerProtocol>(forKey: Self.Key): Swift.Decoder;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Bool, forKey: Self.Key): Swift.Bool;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.String, forKey: Self.Key): Swift.String;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Double, forKey: Self.Key): Swift.Double;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Float, forKey: Self.Key): Swift.Float;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Int, forKey: Self.Key): Swift.Int;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Int8, forKey: Self.Key): Swift.Int8;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Int16, forKey: Self.Key): Swift.Int16;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Int32, forKey: Self.Key): Swift.Int32;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.Int64, forKey: Self.Key): Swift.Int64;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.UInt, forKey: Self.Key): Swift.UInt;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.UInt8, forKey: Self.Key): Swift.UInt8;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.UInt16, forKey: Self.Key): Swift.UInt16;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.UInt32, forKey: Self.Key): Swift.UInt32;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol>(param1: Swift.UInt64, forKey: Self.Key): Swift.UInt64;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<KeyedDecodingContainerProtocol, T>(param1: T, forKey: Self.Key): T;
}