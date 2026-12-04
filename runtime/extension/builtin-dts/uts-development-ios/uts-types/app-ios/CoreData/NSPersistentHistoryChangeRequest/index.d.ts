import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';
import * as Foundation from 'Foundation';

/**
 * A request to fetch or purge persistent history.
 */
export class NSPersistentHistoryChangeRequest extends CoreData.NSPersistentStoreRequest{
    /**
     * Retrieves history based on a fetch request.
     * @paramLabel after
     */
    static fetchHistory(after: Foundation.Date): NSPersistentHistoryChangeRequest;
    /**
     * Retrieves history based on a fetch request.
     * @paramLabel after
     */
    static fetchHistory(after: CoreData.NSPersistentHistoryToken): NSPersistentHistoryChangeRequest;
    /**
     * Retrieves history based on a fetch request.
     * @paramLabel after
     */
    static fetchHistory(after: CoreData.NSPersistentHistoryTransaction): NSPersistentHistoryChangeRequest;
    /**
     * Retrieves history based on a fetch request.
     * @paramLabel withFetch
     */
    static fetchHistory(withFetch: CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>): NSPersistentHistoryChangeRequest;
    /**
     * Purges history older than a given transaction.
     * @paramLabel before
     */
    static deleteHistory(before: Foundation.Date): NSPersistentHistoryChangeRequest;
    /**
     * Purges history older than a given transaction.
     * @paramLabel before
     */
    static deleteHistory(before: CoreData.NSPersistentHistoryToken): NSPersistentHistoryChangeRequest;
    /**
     * Purges history older than a given transaction.
     * @paramLabel before
     */
    static deleteHistory(before: CoreData.NSPersistentHistoryTransaction): NSPersistentHistoryChangeRequest;
    /**
     * The type of result that this request returns.
     */
    resultType: CoreData.NSPersistentHistoryResultType
    /**
     * The specified token, when retrieving history defined by a token.
     */
    token: CoreData.NSPersistentHistoryToken
    /**
     * The specified fetch request, when retrieving history.
     */
    fetchRequest: CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>
    constructor();
}