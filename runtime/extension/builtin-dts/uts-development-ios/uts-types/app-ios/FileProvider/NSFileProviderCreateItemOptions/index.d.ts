import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * Options for creating items.
 */
export class NSFileProviderCreateItemOptions{
    /**
     * Creates an option instance from the raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option indicating that the item may already exist in your remote storage.
     */
    static mayAlreadyExist: FileProvider.NSFileProviderCreateItemOptions
    /**
     * A value indicating a conflict for a deleted item.
     */
    static deletionConflicted: FileProvider.NSFileProviderCreateItemOptions
}