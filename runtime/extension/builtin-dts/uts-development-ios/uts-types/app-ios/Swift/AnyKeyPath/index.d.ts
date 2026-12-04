import * as Swift from 'Swift';
import * as Any from 'Any';

/**
 * A type-erased key path, from any root type to any resulting value
 
type.
 */
export class AnyKeyPath{
    /**
     * The root type for this key path.
     */
    static rootType: Any.Type
    /**
     * The value type for this key path.
     */
    static valueType: Any.Type
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
}