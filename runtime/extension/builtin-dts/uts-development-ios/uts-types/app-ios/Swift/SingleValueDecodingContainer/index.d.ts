import * as Swift from 'Swift';

export interface SingleValueDecodingContainer{
    /**
     * The path of coding keys taken to get to this point in encoding.
     */
    codingPath: Swift.CodingKey[]
    /**
     * Decodes a null value.
     */
    decodeNil<SingleValueDecodingContainer>(): Swift.Bool;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.Bool): Swift.Bool;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.String): Swift.String;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.Double): Swift.Double;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.Float): Swift.Float;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.Int): Swift.Int;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.Int8): Swift.Int8;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.Int16): Swift.Int16;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.Int32): Swift.Int32;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.Int64): Swift.Int64;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.UInt): Swift.UInt;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.UInt8): Swift.UInt8;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.UInt16): Swift.UInt16;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.UInt32): Swift.UInt32;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer>(param1: Swift.UInt64): Swift.UInt64;
    /**
     * Decodes a single value of the given type.
     * @paramLabel _
     */
    decode<SingleValueDecodingContainer, T>(param1: T): T;
}