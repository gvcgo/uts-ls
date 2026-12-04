import * as Swift from 'Swift';
import * as Base from 'Base';

export namespace ReversedCollection{
    /**
     * An index that traverses the same positions as an underlying index,
 
with inverted traversal direction.
     */
    export class Index<Base>{
        /**
         * The position after this position in the underlying collection.
         */
        base: Base.Index
        /**
         * Creates a new index into a reversed collection for the position before
 
the specified index.
         * @paramLabel _
         */
        constructor<Base>(param1: Base.Index);
        /**
         * Hashes the essential components of this value by feeding them into the
 
given hasher.
         * @paramLabel into
         */
        hash<Base, Base.Index>(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
    }
}