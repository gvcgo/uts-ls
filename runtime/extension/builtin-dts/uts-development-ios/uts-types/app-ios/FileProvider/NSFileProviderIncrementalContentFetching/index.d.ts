import * as FileProvider from 'FileProvider';
import * as Foundation from 'Foundation';

/**
 * Support for fetching changes to the item’s content.
 */
export interface NSFileProviderIncrementalContentFetching<NSFileProviderIncrementalContentFetching> extends NSObjectProtocol{
    /**
     * Asks the file provider for an update of the specified item.
     * @paramLabel for
     * @paramLabel version
     * @paramLabel usingExistingContentsAt
     * @paramLabel existingVersion
     * @paramLabel request
     * @paramLabel completionHandler
     */
    fetchContents<NSFileProviderIncrementalContentFetching>(_for: FileProvider.NSFileProviderItemIdentifier, version: FileProvider.NSFileProviderItemVersion, usingExistingContentsAt: Foundation.URL, existingVersion: FileProvider.NSFileProviderItemVersion, request: FileProvider.NSFileProviderRequest, completionHandler: (param0: [Foundation.URL, FileProvider.NSFileProviderItemProtocol, Error])=> void): Foundation.Progress;
}