import * as Swift from 'Swift';

export interface Hashable<Hashable> extends Equatable{
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash<Hashable>(into: Swift.Hasher): void;
}