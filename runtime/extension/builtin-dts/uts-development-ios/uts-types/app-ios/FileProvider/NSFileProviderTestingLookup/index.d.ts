import * as FileProvider from 'FileProvider';

/**
 * An operation that looks up an item.
 */
export interface NSFileProviderTestingLookup<NSFileProviderTestingLookup> extends NSFileProviderTestingOperation, NSObjectProtocol{
    /**
     * The location where the lookup occurs.
     */
    side: FileProvider.NSFileProviderTestingOperationSide
    /**
     * The unique identifier for the item.
     */
    itemIdentifier: FileProvider.NSFileProviderItemIdentifier
}