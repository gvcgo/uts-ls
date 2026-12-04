import * as FileProvider from 'FileProvider';

/**
 * An operation that syncs the deletion of the source item to the target location.
 */
export interface NSFileProviderTestingDeletion<NSFileProviderTestingDeletion> extends NSFileProviderTestingOperation, NSObjectProtocol{
    /**
     * The target location for the delete operation.
     */
    targetSide: FileProvider.NSFileProviderTestingOperationSide
    /**
     * The unique identifier for the source item.
     */
    sourceItemIdentifier: FileProvider.NSFileProviderItemIdentifier
    /**
     * The unique identifier for the target item.
     */
    targetItemIdentifier: FileProvider.NSFileProviderItemIdentifier
    /**
     * The version of the deleted item.
     */
    targetItemBaseVersion: FileProvider.NSFileProviderItemVersion
    /**
     * The domain’s version when the source location deleted the item.
     */
    domainVersion: FileProvider.NSFileProviderDomainVersion
}