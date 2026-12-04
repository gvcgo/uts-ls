import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * A protocol for enumerating pending items.
 */
export interface NSFileProviderPendingSetEnumerator<NSFileProviderPendingSetEnumerator> extends NSFileProviderEnumerator, NSObjectProtocol{
    /**
     * The domain version when the system last refreshed the pending set.
     */
    domainVersion: FileProvider.NSFileProviderDomainVersion
    /**
     * The amount of time, in seconds, between updates to the pending set.
     */
    refreshInterval: Swift.Double
    isMaximumSizeReached: Swift.Bool
}