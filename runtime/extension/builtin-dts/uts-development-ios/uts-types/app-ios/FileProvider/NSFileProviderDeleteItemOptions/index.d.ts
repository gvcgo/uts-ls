import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * Options for deleting items.
 */
export class NSFileProviderDeleteItemOptions{
    /**
     * Creates an option instance from the raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A value indicating that the delete operation removes the item and all of its children.
     */
    static recursive: FileProvider.NSFileProviderDeleteItemOptions
}