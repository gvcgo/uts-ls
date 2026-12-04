export * from "./Code"

import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';
import * as Foundation from 'Foundation';

/**
 * A structure that contains information about File Provider extension errors.
 */
export class NSFileProviderError{
    _nsError: Foundation.NSError
    /**
     * Returns an error object with the specified error code and user info dictionary.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A string that identifies the error domain.
     */
    static errorDomain: Swift.String
    /**
     * An error indicating that you can’t verify the user’s credentials.
     */
    static notAuthenticated: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating that an item with the same name already exists in the same directory.
     */
    static filenameCollision: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating that the sync anchor is too old, and that the system must restart the sync operation from the beginning.
     */
    static syncAnchorExpired: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating that the page is too old, and that the system must restart the enumeration operation from the beginning.
     */
    static pageExpired: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating that the File Provider extension can’t upload the item because it would push the account over its quota.
     */
    static insufficientQuota: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating that the File Provider extension can’t reach the remote server.
     */
    static serverUnreachable: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating that the specified item doesn’t exist.
     */
    static noSuchItem: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating a failed deletion action.
     */
    static deletionRejected: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating an attempt to nonrecursively delete a directory that isn’t empty.
     */
    static directoryNotEmpty: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating that the File Provider manager can’t find the specified provider.
     */
    static providerNotFound: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating a failed sync attempt.
     */
    static cannotSynchronize: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating that the File Provider extension can’t evict a directory because it contains nonevictable items.
     */
    static nonEvictableChildren: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating that the item contains unsynced changes.
     */
    static unsyncedEdits: FileProvider.NSFileProviderError.Code
    /**
     * An error indicating that the File Provider extension can’t evict an item.
     */
    static nonEvictable: FileProvider.NSFileProviderError.Code
    static excludedFromSync: FileProvider.NSFileProviderError.Code
    static domainDisabled: FileProvider.NSFileProviderError.Code
}