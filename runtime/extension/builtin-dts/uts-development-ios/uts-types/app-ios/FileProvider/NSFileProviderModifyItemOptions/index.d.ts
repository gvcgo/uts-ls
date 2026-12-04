import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * Options for modifying items.
 */
export class NSFileProviderModifyItemOptions{
    /**
     * Creates an option instance from the raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option indicating that the changes may already exist in your remote storage.
     */
    static mayAlreadyExist: FileProvider.NSFileProviderModifyItemOptions
}