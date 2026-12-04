import * as ObjectiveC from 'ObjectiveC';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';

/**
 * The on-device index.
 */
export class CSSearchableIndex extends ObjectiveC.NSObject{
    /**
     * The delegate object that can handle index-management tasks.
     */
    indexDelegate: CoreSpotlight.CSSearchableIndexDelegate
    /**
     * Returns a Boolean value that indicates whether indexing is available on the current device.
     */
    static isIndexingAvailable(): Swift.Bool;
    static default(): CSSearchableIndex;
    /**
     * Returns an on-device index with the specified name and data protection class.
     * @paramLabel name
     */
    constructor(name: Swift.String);
    /**
     * Returns an on-device index with the specified name and data protection class.
     * @paramLabel name
     * @paramLabel protectionClass
     */
    constructor(name: Swift.String, protectionClass: Foundation.FileProtectionType);
    /**
     * Adds or updates items in the index.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    indexSearchableItems(param1: CoreSpotlight.CSSearchableItem[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds or updates items in the index.
     * @paramLabel _
     */
    indexSearchableItems(param1: CoreSpotlight.CSSearchableItem[]): void;
    /**
     * Removes from the index all items with the specified identifiers.
     * @paramLabel withIdentifiers
     * @paramLabel completionHandler
     */
    deleteSearchableItems(withIdentifiers: Swift.String[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes from the index all items with the specified identifiers.
     * @paramLabel withIdentifiers
     */
    deleteSearchableItems(withIdentifiers: Swift.String[]): void;
    /**
     * Removes from the index all items with the specified identifiers.
     * @paramLabel withDomainIdentifiers
     * @paramLabel completionHandler
     */
    deleteSearchableItems(withDomainIdentifiers: Swift.String[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes from the index all items with the specified identifiers.
     * @paramLabel withDomainIdentifiers
     */
    deleteSearchableItems(withDomainIdentifiers: Swift.String[]): void;
    /**
     * Deletes all searchable items from the index.
     * @paramLabel completionHandler
     */
    deleteAllSearchableItems(completionHandler: (param0: (Error))=> void): void;
    /**
     * Deletes all searchable items from the index.
     */
    deleteAllSearchableItems(): void;
    /**
     * Returns an on-device index with the specified name and data protection class.
     */
    constructor();
    /**
     * Begins a batch of updates to an index.
     */
    beginBatch(): void;
    /**
     * Ends a batch of index updates and stores the specified state information.
     * @paramLabel withClientState
     * @paramLabel completionHandler
     */
    endBatch(withClientState: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * Ends a batch of index updates and stores the specified state information.
     * @paramLabel withClientState
     */
    endBatch(withClientState: Foundation.Data): void;
    /**
     * Gets the app’s most recently stored state information.
     * @paramLabel completionHandler
     */
    fetchLastClientState(completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Gets the app’s most recently stored state information.
     */
    fetchLastClientState(): Foundation.Data;
    /**
     * @paramLabel forBundleIdentifier
     * @paramLabel itemIdentifier
     * @paramLabel contentType
     * @paramLabel completionHandler
     */
    fetchData(forBundleIdentifier: Swift.String, itemIdentifier: Swift.String, contentType: UniformTypeIdentifiers.UTType, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * @paramLabel forBundleIdentifier
     * @paramLabel itemIdentifier
     * @paramLabel contentType
     */
    fetchData(forBundleIdentifier: Swift.String, itemIdentifier: Swift.String, contentType: UniformTypeIdentifiers.UTType): Foundation.Data;
}