import * as FileProvider from 'FileProvider';

/**
 * An operation that fetches an item’s content.
 */
export interface NSFileProviderTestingContentFetch<NSFileProviderTestingContentFetch> extends NSFileProviderTestingOperation, NSObjectProtocol{
    /**
     * The item’s location.
     */
    side: FileProvider.NSFileProviderTestingOperationSide
    /**
     * The containing item’s unique identifier.
     */
    itemIdentifier: FileProvider.NSFileProviderItemIdentifier
}