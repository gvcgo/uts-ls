import * as Swift from 'Swift';

export interface Encoder{
    /**
     * The path of coding keys taken to get to this point in encoding.
     */
    codingPath: Swift.CodingKey[]
    /**
     * Any contextual information set by the user for encoding.
     */
    userInfo: 
    /**
     * @paramLabel keyedBy
     */
    container<Encoder, Key>(keyedBy: Key): Swift.KeyedEncodingContainer<Key>;
    /**
     * Returns an encoding container appropriate for holding multiple unkeyed
 
values.
     */
    unkeyedContainer<Encoder>(): Swift.UnkeyedEncodingContainer;
    /**
     * Returns an encoding container appropriate for holding a single primitive
 
value.
     */
    singleValueContainer<Encoder>(): Swift.SingleValueEncodingContainer;
}