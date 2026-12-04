import * as FileProvider from 'FileProvider';

/**
 * A protocol for enumerating items and changes.
 */
export interface NSFileProviderEnumerator<NSFileProviderEnumerator> extends NSObjectProtocol{
    /**
     * Stops the enumeration of items and changes.
     */
    invalidate<NSFileProviderEnumerator>(): void;
    /**
     * Requests the next batch of items, starting at the specified page.
     * @paramLabel for
     * @paramLabel startingAt
     */
    enumerateItems<NSFileProviderEnumerator>(_for: FileProvider.NSFileProviderEnumerationObserver, startingAt: FileProvider.NSFileProviderPage): void;
    /**
     * Requests the next batch of changes after the specified sync anchor.
     * @paramLabel for
     * @paramLabel from
     */
    enumerateChanges<NSFileProviderEnumerator>(_for: FileProvider.NSFileProviderChangeObserver, from: FileProvider.NSFileProviderSyncAnchor): void;
    /**
     * Returns the current sync anchor. 
     * @paramLabel completionHandler
     */
    currentSyncAnchor<NSFileProviderEnumerator>(completionHandler: (param0: (FileProvider.NSFileProviderSyncAnchor))=> void): void;
    /**
     * Returns the current sync anchor. 
     */
    currentSyncAnchor<NSFileProviderEnumerator>(): FileProvider.NSFileProviderSyncAnchor;
}