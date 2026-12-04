import * as Foundation from 'Foundation';
import * as FileProvider from 'FileProvider';

/**
 * A synchronization point that represents the last batch of changes returned by the enumerator.
 */
export class NSFileProviderSyncAnchor{
    /**
     * Returns a new sync anchor from the provided data object.
     * @paramLabel _
     */
    constructor(param1: Foundation.Data);
    /**
     * Returns a new sync anchor from the provided data object.
     * @paramLabel rawValue
     */
    constructor(rawValue: Foundation.Data);
    rawValue: Foundation.Data
}