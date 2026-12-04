import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as FileProvider from 'FileProvider';

/**
 * The principal class for the nonreplicated File Provider extension.
 */
export class NSFileProviderExtension extends ObjectiveC.NSObject{
    /**
     * Returns a description of the item associated with the persistent identifier.
     * @paramLabel for
     */
    item(_for: FileProvider.NSFileProviderItemIdentifier): FileProvider.NSFileProviderItemProtocol;
    /**
     * Returns the URL for a given persistent identifier.
     * @paramLabel withPersistentIdentifier
     */
    urlForItem(withPersistentIdentifier: FileProvider.NSFileProviderItemIdentifier): Foundation.URL;
    /**
     * Returns a unique identifier for the given URL.
     * @paramLabel at
     */
    persistentIdentifierForItem(at: Foundation.URL): FileProvider.NSFileProviderItemIdentifier;
    /**
     * Triggers the creation of a placeholder for the given URL.
     * @paramLabel at
     * @paramLabel completionHandler
     */
    providePlaceholder(at: Foundation.URL, completionHandler: (param0: (Error))=> void): void;
    /**
     * Triggers the creation of a placeholder for the given URL.
     * @paramLabel at
     */
    providePlaceholder(at: Foundation.URL): void;
    /**
     * Provides an actual file on disk for a placeholder.
     * @paramLabel at
     * @paramLabel completionHandler
     */
    startProvidingItem(at: Foundation.URL, completionHandler: (param0: (Error))=> void): void;
    /**
     * Provides an actual file on disk for a placeholder.
     * @paramLabel at
     */
    startProvidingItem(at: Foundation.URL): void;
    /**
     * Tells the File Provider extension that a given document is no longer being accessed.
     * @paramLabel at
     */
    stopProvidingItem(at: Foundation.URL): void;
    /**
     * Tells the File Provider extension that a document has changed.
     * @paramLabel at
     */
    itemChanged(at: Foundation.URL): void;
    constructor();
    /**
     * Writes a document placeholder with the provided metadata.
     * @paramLabel at
     * @paramLabel withMetadata
     */
    static writePlaceholder(at: Foundation.URL, withMetadata: ): void;
    /**
     * Returns a placeholder URL for a given document URL.
     * @paramLabel for
     */
    static placeholderURL(_for: Foundation.URL): Foundation.URL;
    /**
     * A purpose identifier for coordinated reads and writes.
     */
    providerIdentifier: Swift.String
    /**
     * The root URL for all shared documents.
     */
    documentStorageURL: Foundation.URL
    /**
     * The domain managed by this file provider object.
     */
    domain: FileProvider.NSFileProviderDomain
    /**
     * Returns an enumerator for the specified item.
     * @paramLabel for
     */
    enumerator(_for: FileProvider.NSFileProviderItemIdentifier): FileProvider.NSFileProviderEnumerator;
    /**
     * Imports a file or package into the given parent directory.
     * @paramLabel at
     * @paramLabel toParentItemIdentifier
     * @paramLabel completionHandler
     */
    importDocument(at: Foundation.URL, toParentItemIdentifier: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: [FileProvider.NSFileProviderItemProtocol, Error])=> void): void;
    /**
     * Imports a file or package into the given parent directory.
     * @paramLabel at
     * @paramLabel toParentItemIdentifier
     */
    importDocument(at: Foundation.URL, toParentItemIdentifier: FileProvider.NSFileProviderItemIdentifier): FileProvider.NSFileProviderItemProtocol;
    /**
     * Creates a directory with the given name inside the given parent directory.
     * @paramLabel withName
     * @paramLabel inParentItemIdentifier
     * @paramLabel completionHandler
     */
    createDirectory(withName: Swift.String, inParentItemIdentifier: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: [FileProvider.NSFileProviderItemProtocol, Error])=> void): void;
    /**
     * Creates a directory with the given name inside the given parent directory.
     * @paramLabel withName
     * @paramLabel inParentItemIdentifier
     */
    createDirectory(withName: Swift.String, inParentItemIdentifier: FileProvider.NSFileProviderItemIdentifier): FileProvider.NSFileProviderItemProtocol;
    /**
     * Renames a document or directory.
     * @paramLabel withIdentifier
     * @paramLabel toName
     * @paramLabel completionHandler
     */
    renameItem(withIdentifier: FileProvider.NSFileProviderItemIdentifier, toName: Swift.String, completionHandler: (param0: [FileProvider.NSFileProviderItemProtocol, Error])=> void): void;
    /**
     * Renames a document or directory.
     * @paramLabel withIdentifier
     * @paramLabel toName
     */
    renameItem(withIdentifier: FileProvider.NSFileProviderItemIdentifier, toName: Swift.String): FileProvider.NSFileProviderItemProtocol;
    /**
     * Moves the specified item into the given parent directory.
     * @paramLabel withIdentifier
     * @paramLabel toParentItemWithIdentifier
     * @paramLabel newName
     * @paramLabel completionHandler
     */
    reparentItem(withIdentifier: FileProvider.NSFileProviderItemIdentifier, toParentItemWithIdentifier: FileProvider.NSFileProviderItemIdentifier, newName: Swift.String, completionHandler: (param0: [FileProvider.NSFileProviderItemProtocol, Error])=> void): void;
    /**
     * Moves the specified item into the given parent directory.
     * @paramLabel withIdentifier
     * @paramLabel toParentItemWithIdentifier
     * @paramLabel newName
     */
    reparentItem(withIdentifier: FileProvider.NSFileProviderItemIdentifier, toParentItemWithIdentifier: FileProvider.NSFileProviderItemIdentifier, newName: Swift.String): FileProvider.NSFileProviderItemProtocol;
    /**
     * Moves an item into the trash.
     * @paramLabel withIdentifier
     * @paramLabel completionHandler
     */
    trashItem(withIdentifier: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: [FileProvider.NSFileProviderItemProtocol, Error])=> void): void;
    /**
     * Moves an item into the trash.
     * @paramLabel withIdentifier
     */
    trashItem(withIdentifier: FileProvider.NSFileProviderItemIdentifier): FileProvider.NSFileProviderItemProtocol;
    /**
     * Moves an item out of the trash.
     * @paramLabel withIdentifier
     * @paramLabel toParentItemIdentifier
     * @paramLabel completionHandler
     */
    untrashItem(withIdentifier: FileProvider.NSFileProviderItemIdentifier, toParentItemIdentifier: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: [FileProvider.NSFileProviderItemProtocol, Error])=> void): void;
    /**
     * Moves an item out of the trash.
     * @paramLabel withIdentifier
     * @paramLabel toParentItemIdentifier
     */
    untrashItem(withIdentifier: FileProvider.NSFileProviderItemIdentifier, toParentItemIdentifier: FileProvider.NSFileProviderItemIdentifier): FileProvider.NSFileProviderItemProtocol;
    /**
     * Permanently deletes an item from the trash.
     * @paramLabel withIdentifier
     * @paramLabel completionHandler
     */
    deleteItem(withIdentifier: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: (Error))=> void): void;
    /**
     * Permanently deletes an item from the trash.
     * @paramLabel withIdentifier
     */
    deleteItem(withIdentifier: FileProvider.NSFileProviderItemIdentifier): void;
    /**
     * Marks an item as recently used and sets its relative order in the Recents list.
     * @paramLabel _
     * @paramLabel forItemIdentifier
     * @paramLabel completionHandler
     */
    setLastUsedDate(param1: Foundation.Date, forItemIdentifier: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: [FileProvider.NSFileProviderItemProtocol, Error])=> void): void;
    /**
     * Marks an item as recently used and sets its relative order in the Recents list.
     * @paramLabel _
     * @paramLabel forItemIdentifier
     */
    setLastUsedDate(param1: Foundation.Date, forItemIdentifier: FileProvider.NSFileProviderItemIdentifier): FileProvider.NSFileProviderItemProtocol;
    /**
     * Tags an item.
     * @paramLabel _
     * @paramLabel forItemIdentifier
     * @paramLabel completionHandler
     */
    setTagData(param1: Foundation.Data, forItemIdentifier: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: [FileProvider.NSFileProviderItemProtocol, Error])=> void): void;
    /**
     * Tags an item.
     * @paramLabel _
     * @paramLabel forItemIdentifier
     */
    setTagData(param1: Foundation.Data, forItemIdentifier: FileProvider.NSFileProviderItemIdentifier): FileProvider.NSFileProviderItemProtocol;
    /**
     * Marks a directory as a favorite and sets its relative order in the Favorites list.
     * @paramLabel _
     * @paramLabel forItemIdentifier
     * @paramLabel completionHandler
     */
    setFavoriteRank(param1: Foundation.NSNumber, forItemIdentifier: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: [FileProvider.NSFileProviderItemProtocol, Error])=> void): void;
    /**
     * Marks a directory as a favorite and sets its relative order in the Favorites list.
     * @paramLabel _
     * @paramLabel forItemIdentifier
     */
    setFavoriteRank(param1: Foundation.NSNumber, forItemIdentifier: FileProvider.NSFileProviderItemIdentifier): FileProvider.NSFileProviderItemProtocol;
    /**
     * Return an array of service sources that let the host app perform actions associated with the specified item.
     * @paramLabel for
     */
    supportedServiceSources(_for: FileProvider.NSFileProviderItemIdentifier): FileProvider.NSFileProviderServiceSource[];
    /**
     * Fetches the thumbnails for items that have been enumerated by the file provider.
     * @paramLabel for
     * @paramLabel requestedSize
     * @paramLabel perThumbnailCompletionHandler
     * @paramLabel completionHandler
     */
    fetchThumbnails(_for: FileProvider.NSFileProviderItemIdentifier[], requestedSize: CoreFoundation.CGSize, perThumbnailCompletionHandler: (param0: [FileProvider.NSFileProviderItemIdentifier, Foundation.Data, Error])=> void, completionHandler: (param0: (Error))=> void): Foundation.Progress;
}