import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * Fields that specify which of the item’s properties have changed.
 */
export class NSFileProviderItemFields{
    /**
     * Creates an option instance from the raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The item’s content.
     */
    static contents: FileProvider.NSFileProviderItemFields
    /**
     * The item’s filename.
     */
    static filename: FileProvider.NSFileProviderItemFields
    /**
     * The identity of the directory that contains the item.
     */
    static parentItemIdentifier: FileProvider.NSFileProviderItemFields
    /**
     * The date the item was last used.
     */
    static lastUsedDate: FileProvider.NSFileProviderItemFields
    /**
     * The tags for the item.
     */
    static tagData: FileProvider.NSFileProviderItemFields
    /**
     * The item’s favorite rank.
     */
    static favoriteRank: FileProvider.NSFileProviderItemFields
    /**
     * The item’s creation date.
     */
    static creationDate: FileProvider.NSFileProviderItemFields
    /**
     * The item’s modification date.
     */
    static contentModificationDate: FileProvider.NSFileProviderItemFields
    /**
     * The flags describing the item’s on-disk representation.
     */
    static fileSystemFlags: FileProvider.NSFileProviderItemFields
    /**
     * The item’s extended attributes.
     */
    static extendedAttributes: FileProvider.NSFileProviderItemFields
    /**
     * The file type and creator codes for the item.
     */
    static typeAndCreator: FileProvider.NSFileProviderItemFields
}