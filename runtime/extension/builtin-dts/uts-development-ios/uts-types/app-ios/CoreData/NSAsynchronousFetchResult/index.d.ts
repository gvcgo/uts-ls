import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';

export class NSAsynchronousFetchResult<ResultType> extends CoreData.NSPersistentStoreAsynchronousResult{
    /**
     * The underlying fetch request that was executed.
     */
    fetchRequest: CoreData.NSAsynchronousFetchRequest<ResultType>
    /**
     * The results that were received from the fetch request.
     */
    finalResult: ResultType[]
    constructor<ResultType>();
}