import * as Swift from 'Swift';

/**
 * A concrete container that provides a view into a decoder’s storage, making
 
the encoded properties of a decodable type accessible by keys.
 */
export class KeyedDecodingContainer<K>{
    /**
     * Creates a new instance with the given container.
     * @paramLabel _
     */
    constructor<K = Container.Key, Container>(param1: Container);
    /**
     * The path of coding keys taken to get to this point in decoding.
     */
    codingPath: Swift.CodingKey[]
    /**
     * All the keys the decoder has for this container.
     */
    allKeys: K[]
    /**
     * Returns a Boolean value indicating whether the decoder contains a value
 
associated with the given key.
     * @paramLabel _
     */
    contains<K>(param1: K): Swift.Bool;
    /**
     * Decodes a null value for the given key.
     * @paramLabel forKey
     */
    decodeNil<K>(forKey: K): Swift.Bool;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.Bool, forKey: K): Swift.Bool;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.String, forKey: K): Swift.String;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.Double, forKey: K): Swift.Double;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.Float, forKey: K): Swift.Float;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.Int, forKey: K): Swift.Int;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.Int8, forKey: K): Swift.Int8;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.Int16, forKey: K): Swift.Int16;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.Int32, forKey: K): Swift.Int32;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.Int64, forKey: K): Swift.Int64;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.UInt, forKey: K): Swift.UInt;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.UInt8, forKey: K): Swift.UInt8;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.UInt16, forKey: K): Swift.UInt16;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.UInt32, forKey: K): Swift.UInt32;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K>(param1: Swift.UInt64, forKey: K): Swift.UInt64;
    /**
     * Decodes a value of the given type for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    decode<K, T>(param1: T, forKey: K): T;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.Bool, forKey: K): Swift.Bool;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.String, forKey: K): Swift.String;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.Double, forKey: K): Swift.Double;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.Float, forKey: K): Swift.Float;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.Int, forKey: K): Swift.Int;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.Int8, forKey: K): Swift.Int8;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.Int16, forKey: K): Swift.Int16;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.Int32, forKey: K): Swift.Int32;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.Int64, forKey: K): Swift.Int64;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.UInt, forKey: K): Swift.UInt;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.UInt8, forKey: K): Swift.UInt8;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.UInt16, forKey: K): Swift.UInt16;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.UInt32, forKey: K): Swift.UInt32;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K>(param1: Swift.UInt64, forKey: K): Swift.UInt64;
    /**
     * Decodes a value of the given type for the given key, if present.
     * @paramLabel _
     * @paramLabel forKey
     */
    decodeIfPresent<K, T>(param1: T, forKey: K): T;
    /**
     * @paramLabel keyedBy
     * @paramLabel forKey
     */
    nestedContainer<K, NestedKey>(keyedBy: NestedKey, forKey: K): Swift.KeyedDecodingContainer<NestedKey>;
    /**
     * Returns the data stored for the given key as represented in an unkeyed
 
container.
     * @paramLabel forKey
     */
    nestedUnkeyedContainer<K>(forKey: K): Swift.UnkeyedDecodingContainer;
    /**
     * Returns a 
 instance for decoding 
 from the container
 
associated with the given key.
     */
    superDecoder<K>(): Swift.Decoder;
    /**
     * Returns a 
 instance for decoding 
 from the container
 
associated with the given key.
     * @paramLabel forKey
     */
    superDecoder<K>(forKey: K): Swift.Decoder;
}