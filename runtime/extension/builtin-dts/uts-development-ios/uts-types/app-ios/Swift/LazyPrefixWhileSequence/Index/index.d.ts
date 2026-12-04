import * as Swift from 'Swift';

export namespace LazyPrefixWhileSequence{
    /**
     * A position in a 
 or
 
 instance.
     */
    export class Index<Base>{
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