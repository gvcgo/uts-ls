import * as FileProvider from 'FileProvider';

/**
 * An operation that resolves a collision by renaming the new item.
 */
export interface NSFileProviderTestingCollisionResolution<NSFileProviderTestingCollisionResolution> extends NSFileProviderTestingOperation, NSObjectProtocol{
    /**
     * The item’s location.
     */
    side: FileProvider.NSFileProviderTestingOperationSide
    /**
     * A description of the renamed item.
     */
    renamedItem: FileProvider.NSFileProviderItemProtocol
}