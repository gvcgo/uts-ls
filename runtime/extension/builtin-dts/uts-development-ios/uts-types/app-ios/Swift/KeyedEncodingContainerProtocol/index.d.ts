import * as Self from 'Self';
import * as Swift from 'Swift';

export interface KeyedEncodingContainerProtocol<Self.Key>{
    /**
     * The path of coding keys taken to get to this point in encoding.
     */
    codingPath: Swift.CodingKey[]
    /**
     * Encodes a null value for the given key.
     * @paramLabel forKey
     */
    encodeNil<KeyedEncodingContainerProtocol>(forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.Bool, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.String, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.Double, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.Float, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.Int, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.Int8, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.Int16, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.Int32, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.Int64, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.UInt, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.UInt8, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.UInt16, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.UInt32, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol>(param1: Swift.UInt64, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    encode<KeyedEncodingContainerProtocol, T>(param1: T, forKey: Self.Key): void;
    /**
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeConditional<KeyedEncodingContainerProtocol, T>(param1: T, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Bool, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.String, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Double, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Float, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Int, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Int8, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Int16, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Int32, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Int64, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.UInt, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.UInt8, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.UInt16, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.UInt32, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.UInt64, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol, T>(param1: T, forKey: Self.Key): void;
    /**
     * @paramLabel keyedBy
     * @paramLabel forKey
     */
    nestedContainer<KeyedEncodingContainerProtocol, NestedKey>(keyedBy: NestedKey, forKey: Self.Key): Swift.KeyedEncodingContainer<NestedKey>;
    /**
     * Stores an unkeyed encoding container for the given key and returns it.
     * @paramLabel forKey
     */
    nestedUnkeyedContainer<KeyedEncodingContainerProtocol>(forKey: Self.Key): Swift.UnkeyedEncodingContainer;
    /**
     * Stores a new nested container for the given key and returns a new encoder
 
instance for encoding 
 into that container.
     */
    superEncoder<KeyedEncodingContainerProtocol>(): Swift.Encoder;
    /**
     * Stores a new nested container for the given key and returns a new encoder
 
instance for encoding 
 into that container.
     * @paramLabel forKey
     */
    superEncoder<KeyedEncodingContainerProtocol>(forKey: Self.Key): Swift.Encoder;
    /**
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeConditional<KeyedEncodingContainerProtocol, T>(param1: T, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Bool, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.String, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Double, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Float, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Int, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Int8, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Int16, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Int32, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.Int64, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.UInt, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.UInt8, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.UInt16, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.UInt32, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol>(param1: Swift.UInt64, forKey: Self.Key): void;
    /**
     * Encodes the given value for the given key if it is not 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    encodeIfPresent<KeyedEncodingContainerProtocol, T>(param1: T, forKey: Self.Key): void;
}