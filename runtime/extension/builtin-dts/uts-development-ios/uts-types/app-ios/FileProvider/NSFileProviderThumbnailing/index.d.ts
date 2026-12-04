import * as CoreFoundation from 'CoreFoundation';
import * as FileProvider from 'FileProvider';
import * as Foundation from 'Foundation';

/**
 * Support for item thumbnails.
 */
export interface NSFileProviderThumbnailing<NSFileProviderThumbnailing> extends NSObjectProtocol{
    /**
     * Asks the file provider for a thumbnail of the specified items.
     * @paramLabel for
     * @paramLabel requestedSize
     * @paramLabel perThumbnailCompletionHandler
     * @paramLabel completionHandler
     */
    fetchThumbnails<NSFileProviderThumbnailing>(_for: FileProvider.NSFileProviderItemIdentifier[], requestedSize: CoreFoundation.CGSize, perThumbnailCompletionHandler: (param0: [FileProvider.NSFileProviderItemIdentifier, Foundation.Data, Error])=> void, completionHandler: (param0: (Error))=> void): Foundation.Progress;
}