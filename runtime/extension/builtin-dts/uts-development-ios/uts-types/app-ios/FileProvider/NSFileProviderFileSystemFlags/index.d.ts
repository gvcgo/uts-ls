import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * Flags that define an item’s on-disk properties and its appearance in the user interface.
 */
export class NSFileProviderFileSystemFlags{
    /**
     * Creates a new file system flag from the provided value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The user can execute the item.
     */
    static userExecutable: FileProvider.NSFileProviderFileSystemFlags
    /**
     * The user can read the item.
     */
    static userReadable: FileProvider.NSFileProviderFileSystemFlags
    /**
     * The user can modify the item.
     */
    static userWritable: FileProvider.NSFileProviderFileSystemFlags
    /**
     * By default, the system hides the item when the user views the file system.
     */
    static hidden: FileProvider.NSFileProviderFileSystemFlags
    /**
     * By default, the system hides the item’s extension when showing its filename.
     */
    static pathExtensionHidden: FileProvider.NSFileProviderFileSystemFlags
}