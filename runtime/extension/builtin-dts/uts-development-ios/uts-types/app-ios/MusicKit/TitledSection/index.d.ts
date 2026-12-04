import * as MusicKit from 'MusicKit';
import * as Swift from 'Swift';

/**
 * A section you can use to request items from the library grouped by title.
 */
export class TitledSection{
    /**
     * The title of the section.
     */
    title: Swift.String
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: MusicKit.MusicItemID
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