import * as Swift from 'Swift';

export namespace FlattenSequence{
    /**
     * A position in a FlattenCollection
     */
    export class Index<Base, Base.Element>{
        /**
         * Hashes the essential components of this value by feeding them into the
 
given hasher.
         * @paramLabel into
         */
        hash<Base, Base.Element, Base.Index, Base.Element.Index>(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
    }
}