import * as FileProvider from 'FileProvider';
import * as Foundation from 'Foundation';

/**
 * Support for providing a custom service source.
 */
export interface NSFileProviderServicing<NSFileProviderServicing> extends NSObjectProtocol{
    /**
     * Asks the File Provider extension for an array of custom communication channels.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    supportedServiceSources<NSFileProviderServicing>(_for: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: [FileProvider.NSFileProviderServiceSource[], Error])=> void): Foundation.Progress;
}