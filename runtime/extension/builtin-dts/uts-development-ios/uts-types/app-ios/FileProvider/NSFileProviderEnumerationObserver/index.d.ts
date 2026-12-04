import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * An observer that receives batches of items during enumeration.
 */
export interface NSFileProviderEnumerationObserver<NSFileProviderEnumerationObserver> extends NSObjectProtocol{
    /**
     * Provides a batch of enumerated items.
     * @paramLabel _
     */
    didEnumerate<NSFileProviderEnumerationObserver>(param1: FileProvider.NSFileProviderItemProtocol[]): void;
    /**
     * Tells the observer that all of the items have been enumerated up to the specified page.
     * @paramLabel upTo
     */
    finishEnumerating<NSFileProviderEnumerationObserver>(upTo: FileProvider.NSFileProviderPage): void;
    /**
     * Tells the observer that an error occurred during item enumeration.
     * @paramLabel _
     */
    finishEnumeratingWithError<NSFileProviderEnumerationObserver>(param1: Error): void;
    /**
     * The page size that the system recommends.
     */
    suggestedPageSize: Swift.Int
}