import * as Swift from 'Swift';

export interface SingleValueEncodingContainer{
    /**
     * The path of coding keys taken to get to this point in encoding.
     */
    codingPath: Swift.CodingKey[]
    /**
     * Encodes a null value.
     */
    encodeNil<SingleValueEncodingContainer>(): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.Bool): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.String): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.Double): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.Float): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.Int): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.Int8): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.Int16): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.Int32): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.Int64): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.UInt): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.UInt8): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.UInt16): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.UInt32): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer>(param1: Swift.UInt64): void;
    /**
     * Encodes a single value of the given type.
     * @paramLabel _
     */
    encode<SingleValueEncodingContainer, T>(param1: T): void;
}