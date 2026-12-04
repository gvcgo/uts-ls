import * as FileProvider from 'FileProvider';

/**
 * An operation that lists a directory’s content.
 */
export interface NSFileProviderTestingChildrenEnumeration<NSFileProviderTestingChildrenEnumeration> extends NSFileProviderTestingOperation, NSObjectProtocol{
    /**
     * The item’s location.
     */
    side: FileProvider.NSFileProviderTestingOperationSide
    /**
     * The containing identifier’s unique identifier.
     */
    itemIdentifier: FileProvider.NSFileProviderItemIdentifier
}