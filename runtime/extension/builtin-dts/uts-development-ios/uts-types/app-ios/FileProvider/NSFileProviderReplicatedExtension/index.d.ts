import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as FileProvider from 'FileProvider';

/**
 * A File Provider extension in which the system replicates the contents on disk.
 */
export interface NSFileProviderReplicatedExtension<NSFileProviderReplicatedExtension> extends NSFileProviderEnumerating, NSObjectProtocol{
    /**
     * Creates an instance of the file provider for the specified domain.
     * @paramLabel domain
     */
    constructor<NSFileProviderReplicatedExtension>(domain: FileProvider.NSFileProviderDomain);
    /**
     * Tells the file provider to perform any necessary cleanup so that the system can deallocate it.
     */
    invalidate<NSFileProviderReplicatedExtension>(): void;
    /**
     * Asks the file provider for the metadata of the provided item.
     * @paramLabel for
     * @paramLabel request
     * @paramLabel completionHandler
     */
    item<NSFileProviderReplicatedExtension>(_for: FileProvider.NSFileProviderItemIdentifier, request: FileProvider.NSFileProviderRequest, completionHandler: (param0: [FileProvider.NSFileProviderItemProtocol, Error])=> void): Foundation.Progress;
    /**
     * Tells the file provider to download the requested item from remote storage.
     * @paramLabel for
     * @paramLabel version
     * @paramLabel request
     * @paramLabel completionHandler
     */
    fetchContents<NSFileProviderReplicatedExtension>(_for: FileProvider.NSFileProviderItemIdentifier, version: FileProvider.NSFileProviderItemVersion, request: FileProvider.NSFileProviderRequest, completionHandler: (param0: [Foundation.URL, FileProvider.NSFileProviderItemProtocol, Error])=> void): Foundation.Progress;
    /**
     * Tells the file provider to create or import an item based on a template.
     * @paramLabel basedOn
     * @paramLabel fields
     * @paramLabel contents
     * @paramLabel options
     * @paramLabel request
     * @paramLabel completionHandler
     */
    createItem<NSFileProviderReplicatedExtension>(basedOn: FileProvider.NSFileProviderItemProtocol, fields: FileProvider.NSFileProviderItemFields, contents: Foundation.URL, options: FileProvider.NSFileProviderCreateItemOptions, request: FileProvider.NSFileProviderRequest, completionHandler: (param0: [FileProvider.NSFileProviderItemProtocol, FileProvider.NSFileProviderItemFields, Swift.Bool, Error])=> void): Foundation.Progress;
    /**
     * Tells the file provider that an item’s content or metadata changed.
     * @paramLabel _
     * @paramLabel baseVersion
     * @paramLabel changedFields
     * @paramLabel contents
     * @paramLabel options
     * @paramLabel request
     * @paramLabel completionHandler
     */
    modifyItem<NSFileProviderReplicatedExtension>(param1: FileProvider.NSFileProviderItemProtocol, baseVersion: FileProvider.NSFileProviderItemVersion, changedFields: FileProvider.NSFileProviderItemFields, contents: Foundation.URL, options: FileProvider.NSFileProviderModifyItemOptions, request: FileProvider.NSFileProviderRequest, completionHandler: (param0: [FileProvider.NSFileProviderItemProtocol, FileProvider.NSFileProviderItemFields, Swift.Bool, Error])=> void): Foundation.Progress;
    /**
     * Tells the file provider to delete an item forever.
     * @paramLabel identifier
     * @paramLabel baseVersion
     * @paramLabel options
     * @paramLabel request
     * @paramLabel completionHandler
     */
    deleteItem<NSFileProviderReplicatedExtension>(identifier: FileProvider.NSFileProviderItemIdentifier, baseVersion: FileProvider.NSFileProviderItemVersion, options: FileProvider.NSFileProviderDeleteItemOptions, request: FileProvider.NSFileProviderRequest, completionHandler: (param0: (Error))=> void): Foundation.Progress;
    /**
     * Tells the File Provider extension that the system finished importing items.
     * @paramLabel completionHandler
     */
    importDidFinish<NSFileProviderReplicatedExtension>(completionHandler: (param0: void)=> void): void;
    /**
     * Tells the File Provider extension that the system finished importing items.
     */
    importDidFinish<NSFileProviderReplicatedExtension>(): void;
    /**
     * Tells the file provider that the set of materialized items changed.
     * @paramLabel completionHandler
     */
    materializedItemsDidChange<NSFileProviderReplicatedExtension>(completionHandler: (param0: void)=> void): void;
    /**
     * Tells the file provider that the set of materialized items changed.
     */
    materializedItemsDidChange<NSFileProviderReplicatedExtension>(): void;
    /**
     * Tells the file provider extension that the set of pending items has changed.
     * @paramLabel completionHandler
     */
    pendingItemsDidChange<NSFileProviderReplicatedExtension>(completionHandler: (param0: void)=> void): void;
    /**
     * Tells the file provider extension that the set of pending items has changed.
     */
    pendingItemsDidChange<NSFileProviderReplicatedExtension>(): void;
}