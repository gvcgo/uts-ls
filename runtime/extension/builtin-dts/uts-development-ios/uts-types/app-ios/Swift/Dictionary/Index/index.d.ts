import * as Swift from 'Swift';

export namespace Dictionary{
    /**
     * The position of a key-value pair in a dictionary.
     */
    export class Index<Key, Value>{
        /**
         * Hashes the essential components of this value by feeding them into the
 
given hasher.
         * @paramLabel into
         */
        hash<Key, Value>(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
    }
}