import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * A protocol that defines the properties of an item managed by the File Provider extension.
 */
export interface NSFileProviderItemProtocol<NSFileProviderItemProtocol> extends NSObjectProtocol{
    /**
     * The item’s persistent identifier.
     */
    itemIdentifier: FileProvider.NSFileProviderItemIdentifier
    /**
     * The persistent identifier of the item's parent folder.
     */
    parentItemIdentifier: FileProvider.NSFileProviderItemIdentifier
    /**
     * The item’s filename.
     */
    filename: Swift.String
    /**
     * The item’s Uniform Type Identifier (UTI).
     */
    typeIdentifier: Swift.String
    /**
     * The file type and creator codes for the item.
     */
    typeAndCreator: FileProvider.NSFileProviderTypeAndCreator
    /**
     * The item’s capabilities.
     */
    capabilities: FileProvider.NSFileProviderItemCapabilities
    /**
     * Flags that define an item’s on-disk properties and its appearance in the user interface.
     */
    fileSystemFlags: FileProvider.NSFileProviderFileSystemFlags
    /**
     * The document's size, in bytes.
     */
    documentSize: Foundation.NSNumber
    /**
     * The number of items contained by this item.
     */
    childItemCount: Foundation.NSNumber
    /**
     * The date the item was created.
     */
    creationDate: Foundation.Date
    /**
     * The date the item was last modified.
     */
    contentModificationDate: Foundation.Date
    /**
     * The extended file attributes synced by the File Provider extension.
     */
    extendedAttributes: 
    /**
     * The date the item was last used.
     */
    lastUsedDate: Foundation.Date
    /**
     * An abstract data blob representing the tags associated with the item.
     */
    tagData: Foundation.Data
    /**
     * A 64-bit, unsigned integer indicating the order of the favorite item in the Favorites list.
     */
    favoriteRank: Foundation.NSNumber
    /**
     * A Boolean value that indicates whether an item is in the trash.
     */
    isTrashed: Swift.Bool
    /**
     * A Boolean value that indicates whether the item has been uploaded to your remote server.
     */
    isUploaded: Swift.Bool
    /**
     * A Boolean value that indicates whether the item is currently uploading to your remote server.
     */
    isUploading: Swift.Bool
    /**
     * An object describing an error that occurred while uploading the item.
     */
    uploadingError: Error
    /**
     * A Boolean value that indicates whether the item has been downloaded from your remote server.
     */
    isDownloaded: Swift.Bool
    /**
     * A Boolean value that indicates whether the item is currently downloading from your remote server.
     */
    isDownloading: Swift.Bool
    /**
     * An object describing an error that occurred while downloading the item.
     */
    downloadingError: Error
    /**
     * A Boolean value that indicates whether the item is the most recent version downloaded from the server.
     */
    isMostRecentVersionDownloaded: Swift.Bool
    /**
     * A Boolean value that indicates whether the item is shared with other users.
     */
    isShared: Swift.Bool
    /**
     * A Boolean value that indicates whether the item was shared by the current user.
     */
    isSharedByCurrentUser: Swift.Bool
    /**
     * The name of the item's owner.
     */
    ownerNameComponents: Foundation.PersonNameComponents
    /**
     * The most recent editor's name.
     */
    mostRecentEditorNameComponents: Foundation.PersonNameComponents
    /**
     * A data value used to determine when the item changes.
     */
    versionIdentifier: Foundation.Data
    /**
     * A version object that tracks changes to an item.
     */
    itemVersion: FileProvider.NSFileProviderItemVersion
    /**
     * The target of the symlink.
     */
    symlinkTargetPath: Swift.String
    /**
     * A property list that contains additional data about the item.
     */
    userInfo: 
    contentPolicy: FileProvider.NSFileProviderContentPolicy
}