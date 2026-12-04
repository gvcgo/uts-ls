import * as FileProvider from 'FileProvider';

/**
 * An operation that syncs the modification of the source item to the target location.
 */
export interface NSFileProviderTestingModification<NSFileProviderTestingModification> extends NSFileProviderTestingOperation, NSObjectProtocol{
    /**
     * The target location for the modification operation.
     */
    targetSide: FileProvider.NSFileProviderTestingOperationSide
    /**
     * A description of the source item.
     */
    sourceItem: FileProvider.NSFileProviderItemProtocol
    /**
     * The unique identifier for the target item.
     */
    targetItemIdentifier: FileProvider.NSFileProviderItemIdentifier
    /**
     * The version of the changed item.
     */
    targetItemBaseVersion: FileProvider.NSFileProviderItemVersion
    /**
     * A list of the fields that changed.
     */
    changedFields: FileProvider.NSFileProviderItemFields
    /**
     * The domain’s version when the change occurred.
     */
    domainVersion: FileProvider.NSFileProviderDomainVersion
}