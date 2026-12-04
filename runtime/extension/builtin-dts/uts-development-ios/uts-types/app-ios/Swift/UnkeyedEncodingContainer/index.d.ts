import * as Swift from 'Swift';

export interface UnkeyedEncodingContainer{
    /**
     * The path of coding keys taken to get to this point in encoding.
     */
    codingPath: Swift.CodingKey[]
    /**
     * The number of elements encoded into the container.
     */
    count: Swift.Int
    /**
     * Encodes a null value.
     */
    encodeNil<UnkeyedEncodingContainer>(): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.Bool): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.String): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.Double): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.Float): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.Int): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.Int8): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.Int16): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.Int32): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.Int64): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.UInt): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.UInt8): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.UInt16): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.UInt32): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer>(param1: Swift.UInt64): void;
    /**
     * Encodes the given value.
     * @paramLabel _
     */
    encode<UnkeyedEncodingContainer, T>(param1: T): void;
    /**
     * @paramLabel _
     */
    encodeConditional<UnkeyedEncodingContainer, T>(param1: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T, T.Element>(contentsOf: T): void;
    /**
     * @paramLabel keyedBy
     */
    nestedContainer<UnkeyedEncodingContainer, NestedKey>(keyedBy: NestedKey): Swift.KeyedEncodingContainer<NestedKey>;
    /**
     * Encodes an unkeyed encoding container and returns it.
     */
    nestedUnkeyedContainer<UnkeyedEncodingContainer>(): Swift.UnkeyedEncodingContainer;
    /**
     * Encodes a nested container and returns an 
 instance for encoding
 
 into that container.
     */
    superEncoder<UnkeyedEncodingContainer>(): Swift.Encoder;
    /**
     * @paramLabel _
     */
    encodeConditional<UnkeyedEncodingContainer, T>(param1: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T>(contentsOf: T): void;
    /**
     * Encodes the given value.
     * @paramLabel contentsOf
     */
    encode<UnkeyedEncodingContainer, T, T.Element>(contentsOf: T): void;
}