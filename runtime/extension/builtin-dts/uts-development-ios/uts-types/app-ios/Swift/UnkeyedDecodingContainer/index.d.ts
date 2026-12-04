import * as Swift from 'Swift';

export interface UnkeyedDecodingContainer{
    /**
     * The path of coding keys taken to get to this point in decoding.
     */
    codingPath: Swift.CodingKey[]
    /**
     * The number of elements contained within this container.
     */
    count: Swift.Int
    /**
     * A Boolean value indicating whether there are no more elements left to be
 
decoded in the container.
     */
    isAtEnd: Swift.Bool
    /**
     * The current decoding index of the container (i.e. the index of the next
 
element to be decoded.) Incremented after every successful decode call.
     */
    currentIndex: Swift.Int
    /**
     * Decodes a null value.
     */
    decodeNil<UnkeyedDecodingContainer>(): Swift.Bool;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.Bool): Swift.Bool;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.String): Swift.String;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.Double): Swift.Double;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.Float): Swift.Float;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.Int): Swift.Int;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.Int8): Swift.Int8;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.Int16): Swift.Int16;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.Int32): Swift.Int32;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.Int64): Swift.Int64;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.UInt): Swift.UInt;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.UInt8): Swift.UInt8;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.UInt16): Swift.UInt16;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.UInt32): Swift.UInt32;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer>(param1: Swift.UInt64): Swift.UInt64;
    /**
     * Decodes a value of the given type.
     * @paramLabel _
     */
    decode<UnkeyedDecodingContainer, T>(param1: T): T;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Bool): Swift.Bool;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.String): Swift.String;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Double): Swift.Double;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Float): Swift.Float;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Int): Swift.Int;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Int8): Swift.Int8;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Int16): Swift.Int16;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Int32): Swift.Int32;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Int64): Swift.Int64;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.UInt): Swift.UInt;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.UInt8): Swift.UInt8;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.UInt16): Swift.UInt16;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.UInt32): Swift.UInt32;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.UInt64): Swift.UInt64;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer, T>(param1: T): T;
    /**
     * @paramLabel keyedBy
     */
    nestedContainer<UnkeyedDecodingContainer, NestedKey>(keyedBy: NestedKey): Swift.KeyedDecodingContainer<NestedKey>;
    /**
     * Decodes an unkeyed nested container.
     */
    nestedUnkeyedContainer<UnkeyedDecodingContainer>(): Swift.UnkeyedDecodingContainer;
    /**
     * Decodes a nested container and returns a 
 instance for decoding
 
 from that container.
     */
    superDecoder<UnkeyedDecodingContainer>(): Swift.Decoder;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Bool): Swift.Bool;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.String): Swift.String;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Double): Swift.Double;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Float): Swift.Float;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Int): Swift.Int;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Int8): Swift.Int8;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Int16): Swift.Int16;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Int32): Swift.Int32;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.Int64): Swift.Int64;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.UInt): Swift.UInt;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.UInt8): Swift.UInt8;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.UInt16): Swift.UInt16;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.UInt32): Swift.UInt32;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer>(param1: Swift.UInt64): Swift.UInt64;
    /**
     * Decodes a value of the given type, if present.
     * @paramLabel _
     */
    decodeIfPresent<UnkeyedDecodingContainer, T>(param1: T): T;
}