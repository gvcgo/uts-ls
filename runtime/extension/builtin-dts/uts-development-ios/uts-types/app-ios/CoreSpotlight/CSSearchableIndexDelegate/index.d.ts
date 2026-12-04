import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';

/**
 * A protocol defining methods a delegate object or app extension uses to handle communication from the on-device index.
 */
export interface CSSearchableIndexDelegate<CSSearchableIndexDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate to reindex the searchable items associated with the specified identifiers.
     * @paramLabel _
     * @paramLabel reindexAllSearchableItemsWithAcknowledgementHandler
     */
    searchableIndex<CSSearchableIndexDelegate>(param1: CoreSpotlight.CSSearchableIndex, reindexAllSearchableItemsWithAcknowledgementHandler: (param0: void)=> void): void;
    /**
     * Tells the delegate to reindex the searchable items associated with the specified identifiers.
     * @paramLabel _
     * @paramLabel reindexSearchableItemsWithIdentifiers
     * @paramLabel acknowledgementHandler
     */
    searchableIndex<CSSearchableIndexDelegate>(param1: CoreSpotlight.CSSearchableIndex, reindexSearchableItemsWithIdentifiers: Swift.String[], acknowledgementHandler: (param0: void)=> void): void;
    /**
     * Tells the delegate that indexing is being throttled.
     * @paramLabel _
     */
    searchableIndexDidThrottle<CSSearchableIndexDelegate>(param1: CoreSpotlight.CSSearchableIndex): void;
    /**
     * Tells the delegate that the index throttling has finished.
     * @paramLabel _
     */
    searchableIndexDidFinishThrottle<CSSearchableIndexDelegate>(param1: CoreSpotlight.CSSearchableIndex): void;
    /**
     * @paramLabel for
     * @paramLabel itemIdentifier
     * @paramLabel typeIdentifier
     */
    data<CSSearchableIndexDelegate>(_for: CoreSpotlight.CSSearchableIndex, itemIdentifier: Swift.String, typeIdentifier: Swift.String): Foundation.Data;
    /**
     * @paramLabel for
     * @paramLabel itemIdentifier
     * @paramLabel typeIdentifier
     * @paramLabel inPlace
     */
    fileURL<CSSearchableIndexDelegate>(_for: CoreSpotlight.CSSearchableIndex, itemIdentifier: Swift.String, typeIdentifier: Swift.String, inPlace: Swift.Bool): Foundation.URL;
}