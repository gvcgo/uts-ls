import * as FileProvider from 'FileProvider';

/**
 * An operation that syncs the creation of the source item to the target location.
 */
export interface NSFileProviderTestingCreation<NSFileProviderTestingCreation> extends NSFileProviderTestingOperation, NSObjectProtocol{
    /**
     * The target location for the new item.
     */
    targetSide: FileProvider.NSFileProviderTestingOperationSide
    /**
     * A description of the item stored at the source.
     */
    sourceItem: FileProvider.NSFileProviderItemProtocol
    /**
     * The domain’s version when the system discovered the item at the source location.
     */
    domainVersion: FileProvider.NSFileProviderDomainVersion
}