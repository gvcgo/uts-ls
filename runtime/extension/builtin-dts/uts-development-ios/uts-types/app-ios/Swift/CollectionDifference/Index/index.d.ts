import * as Swift from 'Swift';

export namespace CollectionDifference{
    /**
     * The position of a collection difference.
     */
    export class Index<ChangeElement>{
        /**
         * Hashes the essential components of this value by feeding them into the
 
given hasher.
         * @paramLabel into
         */
        hash<ChangeElement>(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
    }
}