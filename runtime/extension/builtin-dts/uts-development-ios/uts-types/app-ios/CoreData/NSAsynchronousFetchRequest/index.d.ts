import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

export class NSAsynchronousFetchRequest<ResultType> extends CoreData.NSPersistentStoreRequest{
    /**
     * The underlying fetch request that is executed asynchronously.
     */
    fetchRequest: CoreData.NSFetchRequest<ResultType>
    /**
     * The block that is executed when the fetch request has completed.
     */
    completionBlock: (param0: (CoreData.NSAsynchronousFetchResult<CoreData.NSFetchRequestResult>))=> void
    /**
     * A configuration parameter that assists Core Data with scheduling the asynchronous fetch request.
     */
    estimatedResultCount: Swift.Int
    /**
     * Initializes a new asynchronous fetch request configured with the provided fetch request and completion block.
     * @paramLabel fetchRequest
     * @paramLabel completionBlock
     */
    constructor<ResultType>(fetchRequest: CoreData.NSFetchRequest<ResultType>, completionBlock: (param0: (CoreData.NSAsynchronousFetchResult<ResultType>))=> void);
    /**
     * Initializes a new asynchronous fetch request configured with the provided fetch request and completion block.
     */
    constructor<ResultType>();
}