import * as FileProvider from 'FileProvider';
import * as Foundation from 'Foundation';

/**
 * Support for custom actions.
 */
export interface NSFileProviderCustomAction<NSFileProviderCustomAction> extends NSObjectProtocol{
    /**
     * Tells the File Provider extension to perform a custom action.
     * @paramLabel identifier
     * @paramLabel onItemsWithIdentifiers
     * @paramLabel completionHandler
     */
    performAction<NSFileProviderCustomAction>(identifier: FileProvider.NSFileProviderExtensionActionIdentifier, onItemsWithIdentifiers: FileProvider.NSFileProviderItemIdentifier[], completionHandler: (param0: (Error))=> void): Foundation.Progress;
}