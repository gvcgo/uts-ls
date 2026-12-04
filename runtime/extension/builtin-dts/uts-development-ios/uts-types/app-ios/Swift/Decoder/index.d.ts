import * as Swift from 'Swift';

export interface Decoder{
    /**
     * The path of coding keys taken to get to this point in decoding.
     */
    codingPath: Swift.CodingKey[]
    /**
     * Any contextual information set by the user for decoding.
     */
    userInfo: 
    /**
     * @paramLabel keyedBy
     */
    container<Decoder, Key>(keyedBy: Key): Swift.KeyedDecodingContainer<Key>;
    /**
     * Returns the data stored in this decoder as represented in a container
 
appropriate for holding values with no keys.
     */
    unkeyedContainer<Decoder>(): Swift.UnkeyedDecodingContainer;
    /**
     * Returns the data stored in this decoder as represented in a container
 
appropriate for holding a single primitive value.
     */
    singleValueContainer<Decoder>(): Swift.SingleValueDecodingContainer;
}