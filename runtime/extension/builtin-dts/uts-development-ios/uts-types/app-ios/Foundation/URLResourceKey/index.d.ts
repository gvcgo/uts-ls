import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Keys that apply to file system URLs.
 */
export class URLResourceKey{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Key for the resource properties that have not been set after the 
 method returns an error, returned as an array of 
 objects.
     */
    static keysOfUnsetValuesKey: Foundation.URLResourceKey
    /**
     * The resource’s name in the file system, returned as an 
 object (read-write).
     */
    static nameKey: Foundation.URLResourceKey
    /**
     * The resource’s localized or extension-hidden name, returned as an 
 object (read-only).
     */
    static localizedNameKey: Foundation.URLResourceKey
    /**
     * The key for determining whether the resource is a regular file rather than a directory or a symbolic link.
     */
    static isRegularFileKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the resource is a directory, returned as a Boolean 
 object (read-only).
     */
    static isDirectoryKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the resource is a symbolic link, returned as a Boolean 
 object (read-only).
     */
    static isSymbolicLinkKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the resource is the root directory of a volume, returned as a Boolean 
 object (read-only).
     */
    static isVolumeKey: Foundation.URLResourceKey
    /**
     * The key for determining whether the resource is a file package
     */
    static isPackageKey: Foundation.URLResourceKey
    static isApplicationKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the resource's system immutable bit is set, returned as a Boolean 
 object (read-write).
     */
    static isSystemImmutableKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the resource's user immutable bit is set, returned as a Boolean 
 object (read-write).
     */
    static isUserImmutableKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the resource is normally not displayed to users, returned as a Boolean 
 object (read-write).
     */
    static isHiddenKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the resource’s extension is normally removed from its localized name, returned as a Boolean 
 object (read-write).
     */
    static hasHiddenExtensionKey: Foundation.URLResourceKey
    /**
     * The time at which the resource was created.
     */
    static creationDateKey: Foundation.URLResourceKey
    /**
     * The time at which the resource was most recently accessed.
     */
    static contentAccessDateKey: Foundation.URLResourceKey
    /**
     * The time at which the resource was most recently modified.
     */
    static contentModificationDateKey: Foundation.URLResourceKey
    /**
     * The time at which the resource’s attributes were most recently modified, returned as an 
 object if the volume supports attribute modification dates, or 
 if attribute modification dates are unsupported (read-only).
     */
    static attributeModificationDateKey: Foundation.URLResourceKey
    /**
     * The number of hard links to the resource, returned as an 
 object (read-only).
     */
    static linkCountKey: Foundation.URLResourceKey
    /**
     * The parent directory of the resource, returned as an 
 object, or 
 if the resource is the root directory of its volume (read-only).
     */
    static parentDirectoryURLKey: Foundation.URLResourceKey
    /**
     * The root directory of the resource’s volume, returned as an 
 object (read-only).
     */
    static volumeURLKey: Foundation.URLResourceKey
    /**
     * The resource’s uniform type identifier (UTI), returned as an 
 object (read-only).
     */
    static typeIdentifierKey: Foundation.URLResourceKey
    /**
     * The resource’s type.
     */
    static contentTypeKey: Foundation.URLResourceKey
    /**
     * The resource’s localized type description, returned as an 
 object (read-only).
     */
    static localizedTypeDescriptionKey: Foundation.URLResourceKey
    /**
     * The resource’s label number, returned as an 
 object (read-write).
     */
    static labelNumberKey: Foundation.URLResourceKey
    /**
     * The resource’s label color, returned as an 
 object, or 
 if the resource has no label color (read-only).
     */
    static labelColorKey: Foundation.URLResourceKey
    /**
     * The resource’s localized label text, returned as an 
 object, or 
 if the resource has no localized label text (read-only).
     */
    static localizedLabelKey: Foundation.URLResourceKey
    /**
     * The resource’s normal icon, returned as an 
 object (read-only).
     */
    static effectiveIconKey: Foundation.URLResourceKey
    /**
     * The icon stored with the resource, returned as an 
 object, or 
 if the resource has no custom icon.
     */
    static customIconKey: Foundation.URLResourceKey
    /**
     * The key for the resource’s unique identifier.
     */
    static fileResourceIdentifierKey: Foundation.URLResourceKey
    /**
     * The unique identifier of the resource’s volume, returned as an 
 (read-only).
     */
    static volumeIdentifierKey: Foundation.URLResourceKey
    /**
     * The key for the optimal block size to use when reading or writing the file’s data.
     */
    static preferredIOBlockSizeKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the current process (as determined by the EUID) can read the resource, returned as a Boolean 
 object (read-only).
     */
    static isReadableKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the current process (as determined by the EUID) can write to the resource, returned as a Boolean 
 object (read-only).
     */
    static isWritableKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the current process (as determined by the EUID) can execute the resource (if it is a file) or search the resource (if it is a directory), returned as a Boolean 
 object (read-only).
     */
    static isExecutableKey: Foundation.URLResourceKey
    /**
     * The key for the resource’s security information.
     */
    static fileSecurityKey: Foundation.URLResourceKey
    /**
     * A key for indicating whether the system excludes the resource from all backups of app data.
     */
    static isExcludedFromBackupKey: Foundation.URLResourceKey
    /**
     * The file system path for the URL, returned as an 
 object (read-only).
     */
    static pathKey: Foundation.URLResourceKey
    static canonicalPathKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the URL is a file system trigger directory, returned as a Boolean 
 object (read-only). Traversing or opening a file system trigger directory causes an attempt to mount a file system on the directory.
     */
    static isMountTriggerKey: Foundation.URLResourceKey
    /**
     * An opaque generation identifier, returned as an 
 (read-only)
     */
    static generationIdentifierKey: Foundation.URLResourceKey
    /**
     * The document identifier returned as an 
 (read-only). 
     */
    static documentIdentifierKey: Foundation.URLResourceKey
    /**
     * The time at which the resource’s was created or renamed into or within its parent directory, returned as an 
. Inconsistent behavior may be observed when this attribute is requested on hard-linked items. This property is not supported by all volumes. (read-only)
     */
    static addedToDirectoryDateKey: Foundation.URLResourceKey
    /**
     * The key for the resource’s object type.
     */
    static fileResourceTypeKey: Foundation.URLResourceKey
    /**
     * The key for a value that APFS assigns to identify a file’s content data stream.
     */
    static fileContentIdentifierKey: Foundation.URLResourceKey
    /**
     * The key for a Boolean value that indicates whether cloned files and their original files may share data blocks.
     */
    static mayShareFileContentKey: Foundation.URLResourceKey
    /**
     * The key for a Boolean value that indicates whether the file has extended attributes.
     */
    static mayHaveExtendedAttributesKey: Foundation.URLResourceKey
    /**
     * The key for a Boolean value that indicates whether the file system can delete a file when the system needs to free space.
     */
    static isPurgeableKey: Foundation.URLResourceKey
    /**
     * The key for a Boolean value that indicates whether the file has sparse regions.
     */
    static isSparseKey: Foundation.URLResourceKey
    /**
     * A dictionary of NSImage/UIImage objects keyed by size (read-write). See 
 for a list of possible keys.
     */
    static thumbnailDictionaryKey: Foundation.URLResourceKey
    /**
     * The key for the file’s size, in bytes.
     */
    static fileSizeKey: Foundation.URLResourceKey
    /**
     * The key for the total size allocated on-disk for the file.
     */
    static fileAllocatedSizeKey: Foundation.URLResourceKey
    /**
     * The key for the total displayable size of the file, in bytes.
     */
    static totalFileSizeKey: Foundation.URLResourceKey
    /**
     * The key for the total allocated size of the file, in bytes.
     */
    static totalFileAllocatedSizeKey: Foundation.URLResourceKey
    /**
     * The key for determining whether the file is an alias.
     */
    static isAliasFileKey: Foundation.URLResourceKey
    /**
     * The key for the protection level of the file.
     */
    static fileProtectionKey: Foundation.URLResourceKey
    /**
     * Key for the volume’s descriptive format name, returned as an 
 object (read-only).
     */
    static volumeLocalizedFormatDescriptionKey: Foundation.URLResourceKey
    /**
     * Key for the volume’s total capacity in bytes (read-only).
     */
    static volumeTotalCapacityKey: Foundation.URLResourceKey
    /**
     * Key for the volume’s available capacity in bytes (read-only).
     */
    static volumeAvailableCapacityKey: Foundation.URLResourceKey
    /**
     * Key for the total number of resources on the volume, returned as an 
 object (read-only).
     */
    static volumeResourceCountKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume supports persistent IDs, returned as a Boolean 
 object (read-only).
     */
    static volumeSupportsPersistentIDsKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume supports symbolic links, returned as a Boolean 
 object (read-only).
     */
    static volumeSupportsSymbolicLinksKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume supports hard links, returned as a Boolean 
 object (read-only).
     */
    static volumeSupportsHardLinksKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume supports journaling, returned as a Boolean 
 object (read-only).
     */
    static volumeSupportsJournalingKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume is currently journaling, returned as a Boolean 
 object (read-only).
     */
    static volumeIsJournalingKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume supports sparse files, returned as a Boolean 
 object (read-only).
     */
    static volumeSupportsSparseFilesKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume supports zero runs, returned as a Boolean 
 object (read-only).
     */
    static volumeSupportsZeroRunsKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume supports case-sensitive names, returned as a Boolean 
 object (read-only).
     */
    static volumeSupportsCaseSensitiveNamesKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume supports case-preserved names, returned as a Boolean 
 object (read-only).
     */
    static volumeSupportsCasePreservedNamesKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume supports reliable storage of times for the root directory, returned as a Boolean 
 object (read-only).
     */
    static volumeSupportsRootDirectoryDatesKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume supports returning volume size information, returned as a Boolean 
 object (read-only). If 
, volume size information is available as values of the 
 and
 keys.
     */
    static volumeSupportsVolumeSizesKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume can be renamed, returned as a Boolean 
 object (read-only).
     */
    static volumeSupportsRenamingKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume implements whole-file advisory locks in the style of flock, along with the 
 and 
 flags of the open function, returned as a Boolean 
 object (read-only).
     */
    static volumeSupportsAdvisoryFileLockingKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume supports extended security (access control lists), returned as a Boolean 
 object (read-only).
     */
    static volumeSupportsExtendedSecurityKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume is visible in GUI-based file-browsing environments, such as the Desktop or the Finder application, returned as a Boolean 
 object (read-only).
     */
    static volumeIsBrowsableKey: Foundation.URLResourceKey
    /**
     * Key for the largest file size supported by the volume in bytes, returned as a Boolean 
 object, or 
 if it cannot be determined (read-only).
     */
    static volumeMaximumFileSizeKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume is ejectable from the drive mechanism under software control, returned as a Boolean 
 object (read-only).
     */
    static volumeIsEjectableKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume is removable from the drive mechanism, returned as a Boolean 
 object (read-only).
     */
    static volumeIsRemovableKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume is connected to an internal bus, returned as a Boolean 
 object, or 
 if it cannot be determined (read-only).
     */
    static volumeIsInternalKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume is automounted, returned as a Boolean 
 object (read-only).
     */
    static volumeIsAutomountedKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume is stored on a local device, returned as a Boolean 
 object (read-only).
     */
    static volumeIsLocalKey: Foundation.URLResourceKey
    /**
     * Key for determining whether the volume is read-only, returned as a Boolean 
 object (read-only).
     */
    static volumeIsReadOnlyKey: Foundation.URLResourceKey
    /**
     * Key for the volume’s creation date, returned as an 
 object, or 
 if it cannot be determined (read-only).
     */
    static volumeCreationDateKey: Foundation.URLResourceKey
    /**
     * Key for the URL needed to remount the network volume, returned as an 
 object, or 
 if a URL is not available (read-only).
     */
    static volumeURLForRemountingKey: Foundation.URLResourceKey
    /**
     * Key for the volume’s persistent UUID, returned as an 
 object, or 
 if a persistent UUID is not available (read-only).
     */
    static volumeUUIDStringKey: Foundation.URLResourceKey
    /**
     * The name of the volume, returned as an 
 object (read-write). Settable only if 
 is 
.
     */
    static volumeNameKey: Foundation.URLResourceKey
    /**
     * The name of the volume as it should be displayed in the user interface, returned as an 
 object (read-only).
     */
    static volumeLocalizedNameKey: Foundation.URLResourceKey
    /**
     * Whether the volume is encrypted, returned as 
 containing a Boolean value (read-only).
     */
    static volumeIsEncryptedKey: Foundation.URLResourceKey
    /**
     * Whether the volume is the root filesystem, returned as 
 containing a Boolean value (read-only).
     */
    static volumeIsRootFileSystemKey: Foundation.URLResourceKey
    /**
     * Whether the volume supports transparent decompression of compressed files using 
, returned as 
 containing a Boolean value (read-only).
     */
    static volumeSupportsCompressionKey: Foundation.URLResourceKey
    /**
     * Whether the volume supports cloning using 
, returned as 
 containing a Boolean value (read-only).
     */
    static volumeSupportsFileCloningKey: Foundation.URLResourceKey
    /**
     * Whether the volume supports renaming using 
 with the 
 option, returned as 
 containing a Boolean value (read-only).
     */
    static volumeSupportsSwapRenamingKey: Foundation.URLResourceKey
    /**
     * Whether the volume supports exclusive renaming using 
 with the 
 option, returned as 
 containing a Boolean value (read-only).
     */
    static volumeSupportsExclusiveRenamingKey: Foundation.URLResourceKey
    static volumeSupportsImmutableFilesKey: Foundation.URLResourceKey
    static volumeSupportsAccessPermissionsKey: Foundation.URLResourceKey
    /**
     * A Boolean value that indicates the volume supports data protection for files.
     */
    static volumeSupportsFileProtectionKey: Foundation.URLResourceKey
    /**
     * Key for the volume’s available capacity in bytes for storing important resources (read-only).
     */
    static volumeAvailableCapacityForImportantUsageKey: Foundation.URLResourceKey
    /**
     * Key for the volume’s available capacity in bytes for storing nonessential resources (read-only).
     */
    static volumeAvailableCapacityForOpportunisticUsageKey: Foundation.URLResourceKey
    /**
     * The key for a Boolean value that indicates whether the item is in iCloud storage.
     */
    static isUbiquitousItemKey: Foundation.URLResourceKey
    /**
     * The key for a Boolean value that indicates whether this item has outstanding conflicts.
     */
    static ubiquitousItemHasUnresolvedConflictsKey: Foundation.URLResourceKey
    /**
     * The key for a Boolean value that indicates whether the system is downloading the item from iCloud.
     */
    static ubiquitousItemIsDownloadingKey: Foundation.URLResourceKey
    /**
     * The key for a Boolean value that indicates whether the system uploads the item’s data to iCloud storage.
     */
    static ubiquitousItemIsUploadedKey: Foundation.URLResourceKey
    /**
     * The key for a Boolean value that indicates whether the system is uploading the item to iCloud.
     */
    static ubiquitousItemIsUploadingKey: Foundation.URLResourceKey
    /**
     * The key for the current download state for the item.
     */
    static ubiquitousItemDownloadingStatusKey: Foundation.URLResourceKey
    /**
     * The key for an error object that indicates why downloading the item from iCloud fails.
     */
    static ubiquitousItemDownloadingErrorKey: Foundation.URLResourceKey
    /**
     * The key for an error object that indicates why uploading the item to iCloud fails.
     */
    static ubiquitousItemUploadingErrorKey: Foundation.URLResourceKey
    /**
     * The key for a Boolean value that indicates whether the system has already made a call 
 to download the item.
     */
    static ubiquitousItemDownloadRequestedKey: Foundation.URLResourceKey
    /**
     * The key for a string that contains the name of the item’s container as it appears to the user.
     */
    static ubiquitousItemContainerDisplayNameKey: Foundation.URLResourceKey
    /**
     * The key of a Boolean value that indicates whether the system excludes the item from syncing.
     */
    static ubiquitousItemIsExcludedFromSyncKey: Foundation.URLResourceKey
    /**
     * The key for a Boolean value that indicates a shared item.
     */
    static ubiquitousItemIsSharedKey: Foundation.URLResourceKey
    /**
     * The key for the role of the current user.
     */
    static ubiquitousSharedItemCurrentUserRoleKey: Foundation.URLResourceKey
    /**
     * The key for the current user’s permissions.
     */
    static ubiquitousSharedItemCurrentUserPermissionsKey: Foundation.URLResourceKey
    /**
     * The key for the name components of the item’s owner.
     */
    static ubiquitousSharedItemOwnerNameComponentsKey: Foundation.URLResourceKey
    /**
     * The key for the name components of the most recent editor.
     */
    static ubiquitousSharedItemMostRecentEditorNameComponentsKey: Foundation.URLResourceKey
}