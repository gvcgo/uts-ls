import * as MusicKit from 'MusicKit';
import * as Swift from 'Swift';

/**
 * A type-erased identifier for a music item property, from any root type
 
to any resulting value type.
 */
export class AnyMusicProperty{
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
}