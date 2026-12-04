import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The properties that the file system resources support.
 */
export class URLResourceValues{
    /**
     * Initializes a new resource values structure.
     */
    constructor();
    /**
     * A loosely-typed dictionary containing all keys and values.
     */
    allValues: 
    /**
     * The resource name provided by the file system.
     */
    name: Swift.String
    /**
     * Localized or extension-hidden name as displayed to users.
     */
    localizedName: Swift.String
    /**
     * A Boolean value that indicates whether the resource is a regular file.
     */
    isRegularFile: Swift.Bool
    /**
     * A Boolean value that indicates whether the resource is a directory.
     */
    isDirectory: Swift.Bool
    /**
     * True for symlinks.
     */
    isSymbolicLink: Swift.Bool
    /**
     * A Boolean value that indicates whether the root directory is a volume.
     */
    isVolume: Swift.Bool
    /**
     * True for packaged directories.
     */
    isPackage: Swift.Bool
    /**
     * A Boolean value that indicates whether the resource is an application.
     */
    isApplication: Swift.Bool
    /**
     * True for system-immutable resources.
     */
    isSystemImmutable: Swift.Bool
    /**
     * True for user-immutable resources
     */
    isUserImmutable: Swift.Bool
    /**
     * True for resources normally not displayed to users.
     */
    isHidden: Swift.Bool
    /**
     * True for resources whose filename extension is removed from the localized name property.
     */
    hasHiddenExtension: Swift.Bool
    /**
     * The date the resource was created.
     */
    creationDate: Foundation.Date
    /**
     * The date the resource was last accessed.
     */
    contentAccessDate: Foundation.Date
    /**
     * The time the resource content was last modified.
     */
    contentModificationDate: Foundation.Date
    /**
     * The time the resource’s attributes were last modified.
     */
    attributeModificationDate: Foundation.Date
    /**
     * Number of hard links to the resource.
     */
    linkCount: Swift.Int
    /**
     * The resource’s parent directory, if any.
     */
    parentDirectory: Foundation.URL
    /**
     * URL of the volume on which the resource is stored.
     */
    volume: Foundation.URL
    /**
     * A string that represents the identifier for the type of the resource.
     */
    typeIdentifier: Swift.String
    /**
     * User-visible type or “kind” description.
     */
    localizedTypeDescription: Swift.String
    /**
     * The label number assigned to the resource.
     */
    labelNumber: Swift.Int
    /**
     * The user-visible label text.
     */
    localizedLabel: Swift.String
    /**
     * An identifier for comparing two file system objects for equality.
     */
    fileResourceIdentifier: (Foundation.NSCopying)
    /**
     * An identifier that identifies the volume the file system object is on.
     */
    volumeIdentifier: (Foundation.NSCopying)
    /**
     * A value APFS assigns that identifies a file’s content data stream.
     */
    fileContentIdentifier: Swift.Int64
    /**
     * The optimal block size when reading or writing this file’s data, or nil if not available.
     */
    preferredIOBlockSize: Swift.Int
    /**
     * True if this process (as determined by EUID) can read the resource.
     */
    isReadable: Swift.Bool
    /**
     * True if this process (as determined by EUID) can write to the resource.
     */
    isWritable: Swift.Bool
    /**
     * A Boolean value that indicates whether you can execute the file resource or search a directory resource.
     */
    isExecutable: Swift.Bool
    /**
     * The file system object’s security information.
     */
    fileSecurity: Foundation.NSFileSecurity
    /**
     * True if resource should be excluded from backups, false otherwise.
     */
    isExcludedFromBackup: Swift.Bool
    /**
     * The URL’s path as a file system path.
     */
    path: Swift.String
    /**
     * The URL’s path as a canonical absolute file system path.
     */
    canonicalPath: Swift.String
    /**
     * A Boolean value that indicates whether this URL is a file system trigger directory.
     */
    isMountTrigger: Swift.Bool
    /**
     * An opaque generation identifier which can be compared using 
 to determine if the data in a document has been modified.
     */
    generationIdentifier: (Foundation.NSCopying)
    /**
     * A value that the kernel assigns to identify a document.
     */
    documentIdentifier: Swift.Int
    /**
     * The date the resource was created, or renamed into or within its parent directory. 
     */
    addedToDirectoryDate: Foundation.Date
    /**
     * A Boolean value that indicates the file may have extended attributes.
     */
    mayHaveExtendedAttributes: Swift.Bool
    /**
     * A Boolean value that indicates whether the file system can delete a file when the system needs to free space.
     */
    isPurgeable: Swift.Bool
    /**
     * A Boolean value that indicates whether the file has sparse regions.
     */
    isSparse: Swift.Bool
    /**
     * A Boolean value that indicates whether the cloned files and their original files may share data blocks.
     */
    mayShareFileContent: Swift.Bool
    /**
     * The type of the file system object.
     */
    fileResourceType: Foundation.URLFileResourceType
    /**
     * The volume format that’s visible to the user.
     */
    volumeLocalizedFormatDescription: Swift.String
    /**
     * The volume’s total capacity, in bytes.
     */
    volumeTotalCapacity: Swift.Int
    /**
     * The volume’s available capacity, in bytes.
     */
    volumeAvailableCapacity: Swift.Int
    /**
     * The volume’s available capacity for storing important resources, in bytes.
     */
    volumeAvailableCapacityForImportantUsage: Swift.Int64
    /**
     * The volume’s available capacity for storing nonessential resources, in bytes.
     */
    volumeAvailableCapacityForOpportunisticUsage: Swift.Int64
    /**
     * The total number of resources on the volume.
     */
    volumeResourceCount: Swift.Int
    /**
     * A Boolean value that indicates whether the volume format supports persistent object identifiers and can look up file system objects by their IDs.
     */
    volumeSupportsPersistentIDs: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume format supports symbolic links.
     */
    volumeSupportsSymbolicLinks: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume format supports hard links.
     */
    volumeSupportsHardLinks: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume format supports a journal used to speed recovery in case of unplanned restart (such as a power outage or crash).
     */
    volumeSupportsJournaling: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume is currently using a journal for speedy recovery after an unplanned restart.
     */
    volumeIsJournaling: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume format supports sparse files.
     */
    volumeSupportsSparseFiles: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume keeps track of allocated but unwritten parts of a file so that it can substitute zeroes without actually writing zeroes to the media.
     */
    volumeSupportsZeroRuns: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume format treats upper and lower case characters in file and directory names as different.
     */
    volumeSupportsCaseSensitiveNames: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume format preserves the case of file and directory names.
     */
    volumeSupportsCasePreservedNames: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume supports reliable storage of times for the root directory.
     */
    volumeSupportsRootDirectoryDates: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume supports returning volume size values.
     */
    volumeSupportsVolumeSizes: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume can be renamed.
     */
    volumeSupportsRenaming: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume implements whole-file flock(2) style advisory locks, and the O_EXLOCK and O_SHLOCK flags of the open(2) call.
     */
    volumeSupportsAdvisoryFileLocking: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume implements extended security (ACLs).
     */
    volumeSupportsExtendedSecurity: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume is visible through the user interface.
     */
    volumeIsBrowsable: Swift.Bool
    /**
     * The largest file size supported by this file system, in bytes, or 
 if this cannot be determined.
     */
    volumeMaximumFileSize: Swift.Int
    /**
     * A Boolean value that indicates whether the volume’s media is ejectable from the drive mechanism under software control.
     */
    volumeIsEjectable: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume’s media is removable from the drive mechanism.
     */
    volumeIsRemovable: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume’s device is connected to an internal bus, or 
 if not available.
     */
    volumeIsInternal: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume is automounted.
     */
    volumeIsAutomounted: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume is stored on a local device.
     */
    volumeIsLocal: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume is read-only.
     */
    volumeIsReadOnly: Swift.Bool
    /**
     * The volume’s creation date, or 
 if this cannot be determined.
     */
    volumeCreationDate: Foundation.Date
    /**
     * The 
 needed to remount a network volume, or 
 if not available.
     */
    volumeURLForRemounting: Foundation.URL
    /**
     * The volume’s persistent 
 as a string, or 
 if a persistent 
 is not available for the volume.
     */
    volumeUUIDString: Swift.String
    /**
     * The name of the volume.
     */
    volumeName: Swift.String
    /**
     * The name of the volume that’s visible to the user.
     */
    volumeLocalizedName: Swift.String
    /**
     * A Boolean value that indicates whether the volume is encrypted.
     */
    volumeIsEncrypted: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume is the root filesystem.
     */
    volumeIsRootFileSystem: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume supports transparent decompression of compressed files using decmpfs.
     */
    volumeSupportsCompression: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume supports file cloning.
     */
    volumeSupportsFileCloning: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume supports swapping source and target files when both exist.
     */
    volumeSupportsSwapRenaming: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume warns of a pre-existing destination when renaming a file.
     */
    volumeSupportsExclusiveRenaming: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume supports making files immutable.
     */
    volumeSupportsImmutableFiles: Swift.Bool
    /**
     * A Boolean value that indicates whether the volume supports setting standard access permissions.
     */
    volumeSupportsAccessPermissions: Swift.Bool
    /**
     * A Boolean value that indicates whether the item is in the iCloud storage.
     */
    isUbiquitousItem: Swift.Bool
    /**
     * A Boolean value that indicates whether the item has outstanding conflicts.
     */
    ubiquitousItemHasUnresolvedConflicts: Swift.Bool
    /**
     * A Boolean value that indicates whether the system is downloading the item.
     */
    ubiquitousItemIsDownloading: Swift.Bool
    /**
     * A Boolean value that indicates whether data is present in the cloud for the item.
     */
    ubiquitousItemIsUploaded: Swift.Bool
    /**
     * A Boolean value that indicates whether the system is uploading the item.
     */
    ubiquitousItemIsUploading: Swift.Bool
    /**
     * The download status of the item.
     */
    ubiquitousItemDownloadingStatus: Foundation.URLUbiquitousItemDownloadingStatus
    /**
     * The error when downloading the item from iCloud fails.
     */
    ubiquitousItemDownloadingError: Foundation.NSError
    /**
     * The error when uploading the item to iCloud fails.
     */
    ubiquitousItemUploadingError: Foundation.NSError
    /**
     * A Boolean value that indicates whether the user or the system requests a download of the item.
     */
    ubiquitousItemDownloadRequested: Swift.Bool
    /**
     * The name of the item’s container as the system displays it to users.
     */
    ubiquitousItemContainerDisplayName: Swift.String
    /**
     * A Boolean value that indicates the system excludes the item from syncing.
     */
    ubiquitousItemIsExcludedFromSync: Swift.Bool
    /**
     * A Boolean value that indicates a shared item.
     */
    ubiquitousItemIsShared: Swift.Bool
    /**
     * The current user’s role for the shared item.
     */
    ubiquitousSharedItemCurrentUserRole: Foundation.URLUbiquitousSharedItemRole
    /**
     * The current user’s permissions for the shared item.
     */
    ubiquitousSharedItemCurrentUserPermissions: Foundation.URLUbiquitousSharedItemPermissions
    /**
     * The name components of the owner of the shared item.
     */
    ubiquitousSharedItemOwnerNameComponents: Foundation.PersonNameComponents
    /**
     * The name components of the most recent editor of the shared item.
     */
    ubiquitousSharedItemMostRecentEditorNameComponents: Foundation.PersonNameComponents
    /**
     * The protection level for the file.
     */
    fileProtection: Foundation.URLFileProtection
    /**
     * The total file size, in bytes.
     */
    fileSize: Swift.Int
    /**
     * The total allocated size on-disk for the file, in bytes.
     */
    fileAllocatedSize: Swift.Int
    /**
     * The total displayable size of the file, in bytes.
     */
    totalFileSize: Swift.Int
    /**
     * The total allocated size of the file, in bytes.
     */
    totalFileAllocatedSize: Swift.Int
    /**
     * true if the resource is a Finder alias file or a symlink, false otherwise
     */
    isAliasFile: Swift.Bool
}