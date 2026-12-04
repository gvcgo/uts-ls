import * as Swift from 'Swift';

/**
 * A concrete container that provides a view into an encoder’s storage, making
 
the encoded properties of an encodable type accessible by keys.
 */
export class KeyedEncodingContainer<K>{
    /**
     * Creates a new instance with the given container.
     * @paramLabel _
     */
    constructor<K = Container.Key, Container>(param1: Container);
    /**
     * The path of coding keys taken to get to this point in encoding.
     */
    codingPath: Swift.CodingKey[]
    /**
     * Encodes a null value for the given key.
     * @paramLabel forKey
     */
    encodeNil<K>(forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.Bool, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.String, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.Double, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.Float, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.Int, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.Int8, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.Int16, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.Int32, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.Int64, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.UInt, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.UInt8, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.UInt16, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.UInt32, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K>(param1: Swift.UInt64, forKey: K): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<K, T>(param1: T, forKey: K): void;
    /**
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeConditional<K, T>(param1: T, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.Bool, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.String, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.Double, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.Float, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.Int, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.Int8, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.Int16, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.Int32, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.Int64, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.UInt, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.UInt8, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.UInt16, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.UInt32, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K>(param1: Swift.UInt64, forKey: K): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<K, T>(param1: T, forKey: K): void;
    /**
     * @paramLabel keyedBy
     * @paramLabel forKey
     */
    nestedContainer<K, NestedKey>(keyedBy: NestedKey, forKey: K): Swift.KeyedEncodingContainer<NestedKey>;
    /**
     * Stores an unkeyed encoding container for the given key and returns it.
     * @paramLabel forKey
     */
    nestedUnkeyedContainer<K>(forKey: K): Swift.UnkeyedEncodingContainer;
    /**
     * Stores a new nested container for the given key and returns a new encoder
 
instance for encoding 
 into that container.
     */
    superEncoder<K>(): Swift.Encoder;
    /**
     * Stores a new nested container for the given key and returns a new encoder
 
instance for encoding 
 into that container.
     * @paramLabel forKey
     */
    superEncoder<K>(forKey: K): Swift.Encoder;
}