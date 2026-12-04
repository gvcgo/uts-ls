import * as Swift from 'Swift';
import * as MusicKit from 'MusicKit';

/**
 * An object that contains results for a library sectioned request.
 */
export class MusicLibrarySectionedResponse<SectionType, MusicItemType>{
    /**
     * An array of sections that match the filters on the originating library request.
     */
    sections: MusicKit.MusicLibrarySection<SectionType, MusicItemType>[]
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