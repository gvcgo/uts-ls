import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * An item’s capabilities, which define the actions that the user can perform in the document browser.
 */
export class NSFileProviderItemCapabilities{
    /**
     * Returns a newly created item capabilities value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A value indicating that the value can be read from.
     */
    static allowsReading: FileProvider.NSFileProviderItemCapabilities
    /**
     * A value indicating that the item can be written to.
     */
    static allowsWriting: FileProvider.NSFileProviderItemCapabilities
    /**
     * A value indicating that the item can be moved.
     */
    static allowsReparenting: FileProvider.NSFileProviderItemCapabilities
    /**
     * A value indicating that the item can be renamed.
     */
    static allowsRenaming: FileProvider.NSFileProviderItemCapabilities
    /**
     * A value indicating that the item can be moved to the trash.
     */
    static allowsTrashing: FileProvider.NSFileProviderItemCapabilities
    /**
     * A value indicating that the item can be deleted.
     */
    static allowsDeleting: FileProvider.NSFileProviderItemCapabilities
    /**
     * A value indicating that the system can delete the local copy of the item.
     */
    static allowsEvicting: FileProvider.NSFileProviderItemCapabilities
    /**
     * A value indicating that the user can add subitems.
     */
    static allowsAddingSubItems: FileProvider.NSFileProviderItemCapabilities
    /**
     * A value indicating that the item's contents can be enumerated.
     */
    static allowsContentEnumerating: FileProvider.NSFileProviderItemCapabilities
    /**
     * A convenience value for enabling all capabilities.
     */
    static allowsAll: FileProvider.NSFileProviderItemCapabilities
}