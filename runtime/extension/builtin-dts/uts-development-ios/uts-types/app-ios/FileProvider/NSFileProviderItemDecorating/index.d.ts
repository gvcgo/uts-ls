import * as FileProvider from 'FileProvider';

/**
 * Support for decorating items.
 */
export interface NSFileProviderItemDecorating<NSFileProviderItemDecorating> extends NSFileProviderItemProtocol, NSObjectProtocol{
    /**
     * Asks the item for an array of decorations.
     */
    decorations: FileProvider.NSFileProviderItemDecorationIdentifier[]
}