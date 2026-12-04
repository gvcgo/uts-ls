import * as FileProvider from 'FileProvider';

/**
 * Support for enumerating the file provider’s contents.
 */
export interface NSFileProviderEnumerating<NSFileProviderEnumerating> extends NSObjectProtocol{
    /**
     * Tells the file provider to return an enumerator for the provided directory.
     * @paramLabel for
     * @paramLabel request
     */
    enumerator<NSFileProviderEnumerating>(_for: FileProvider.NSFileProviderItemIdentifier, request: FileProvider.NSFileProviderRequest): FileProvider.NSFileProviderEnumerator;
}