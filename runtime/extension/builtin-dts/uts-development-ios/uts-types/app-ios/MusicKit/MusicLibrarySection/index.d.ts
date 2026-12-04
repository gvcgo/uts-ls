import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * A section for a library sectioned response.
 */
export class MusicLibrarySection<SectionType, MusicItemType>{
    /**
     * A collection of items that correspond to the children of the section.
     */
    items: MusicKit.MusicItemCollection<MusicItemType>
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: MusicKit.MusicItemID
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash<SectionType, MusicItemType>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
}