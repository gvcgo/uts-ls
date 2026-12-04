import * as Swift from 'Swift';

export namespace Set{
    /**
     * The position of an element in a set.
     */
    export class Index<Element>{
        /**
         * Hashes the essential components of this value by feeding them into the
 
given hasher.
         * @paramLabel into
         */
        hash<Element>(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
    }
}