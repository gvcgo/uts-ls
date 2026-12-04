import * as Foundation from 'Foundation';
import * as FileProvider from 'FileProvider';

/**
 * A synchronization point that represents the next batch of items to be returned by an enumerator.
 */
export class NSFileProviderPage{
    /**
     * Creates a new page structure from the given raw value.
     * @paramLabel _
     */
    constructor(param1: Foundation.Data);
    /**
     * Creates a new page structure from the given raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Foundation.Data);
    rawValue: Foundation.Data
    /**
     * The initial batch of items when sorted by date.
     */
    static initialPageSortedByDate: Foundation.NSData
    /**
     * The initial batch of items when sorted by name.
     */
    static initialPageSortedByName: Foundation.NSData
}