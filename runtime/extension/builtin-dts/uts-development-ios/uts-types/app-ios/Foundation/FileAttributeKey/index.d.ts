import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Keys in dictionaries used to get and set file attributes.
 */
export class FileAttributeKey{
    /**
     * Creates a file attribute key from a raw value string.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a file attribute key from a raw value string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The key in a file attribute dictionary whose value indicates the file’s type. 
     */
    static type: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the file’s size in bytes.
     */
    static size: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the file’s last modified date.
     */
    static modificationDate: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the file’s reference count.
     */
    static referenceCount: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the identifier for the device on which the file resides.
     */
    static deviceIdentifier: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the name of the file’s owner.
     */
    static ownerAccountName: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the group name of the file’s owner.
     */
    static groupOwnerAccountName: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the file’s Posix permissions.
     */
    static posixPermissions: Foundation.FileAttributeKey
    /**
     * The key in a file system attribute dictionary whose value indicates the filesystem number of the file system.
     */
    static systemNumber: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the file’s filesystem file number. 
     */
    static systemFileNumber: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates whether the file’s extension is hidden.
     */
    static extensionHidden: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the file’s HFS creator code.
     */
    static hfsCreatorCode: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the file’s HFS type code.
     */
    static hfsTypeCode: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates whether the file is mutable. 
     */
    static immutable: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates whether the file is read-only.
     */
    static appendOnly: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the file's creation date.
     */
    static creationDate: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the file’s owner's account ID.
     */
    static ownerAccountID: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates the file’s group ID.
     */
    static groupOwnerAccountID: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value indicates whether the file is busy.
     */
    static busy: Foundation.FileAttributeKey
    /**
     * The key in a file attribute dictionary whose value identifies the protection level for this file.
     */
    static protectionKey: Foundation.FileAttributeKey
    /**
     * The key in a file system attribute dictionary whose value indicates the size of the file system.
     */
    static systemSize: Foundation.FileAttributeKey
    /**
     * The key in a file system attribute dictionary whose value indicates the amount of free space on the file system.
     */
    static systemFreeSize: Foundation.FileAttributeKey
    /**
     * The key in a file system attribute dictionary whose value indicates the number of nodes in the file system.
     */
    static systemNodes: Foundation.FileAttributeKey
    /**
     * The key in a file system attribute dictionary whose value indicates the number of free nodes in the file system.
     */
    static systemFreeNodes: Foundation.FileAttributeKey
}