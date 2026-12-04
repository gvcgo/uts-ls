import * as FileProvider from 'FileProvider';

/**
 * An operation that alerts the system to either local or remote storage changes.
 */
export interface NSFileProviderTestingIngestion<NSFileProviderTestingIngestion> extends NSFileProviderTestingOperation, NSObjectProtocol{
    /**
     * The location where the change occurred.
     */
    side: FileProvider.NSFileProviderTestingOperationSide
    /**
     * The unique identifier for the item that changed.
     */
    itemIdentifier: FileProvider.NSFileProviderItemIdentifier
    /**
     * A description of the item that changed.
     */
    item: FileProvider.NSFileProviderItemProtocol
}