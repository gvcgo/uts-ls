import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * An observer that receives changes and deletions during enumeration.
 */
export interface NSFileProviderChangeObserver<NSFileProviderChangeObserver> extends NSObjectProtocol{
    /**
     * Tells the observer that the specified items have been updated.
     * @paramLabel _
     */
    didUpdate<NSFileProviderChangeObserver>(param1: FileProvider.NSFileProviderItemProtocol[]): void;
    /**
     * Tells the observer that the specified items have been deleted.
     * @paramLabel withIdentifiers
     */
    didDeleteItems<NSFileProviderChangeObserver>(withIdentifiers: FileProvider.NSFileProviderItemIdentifier[]): void;
    /**
     * Tells the observer that all of the changes have been enumerated up to the specified sync anchor.
     * @paramLabel upTo
     * @paramLabel moreComing
     */
    finishEnumeratingChanges<NSFileProviderChangeObserver>(upTo: FileProvider.NSFileProviderSyncAnchor, moreComing: Swift.Bool): void;
    /**
     * Tells the observer that an error occurred during change notification.
     * @paramLabel _
     */
    finishEnumeratingWithError<NSFileProviderChangeObserver>(param1: Error): void;
    /**
     * The batch size that the system recommends.
     */
    suggestedBatchSize: Swift.Int
}