import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';

/**
 * Criteria used to retrieve data from or save data to a persistent store.
 */
export class NSPersistentStoreRequest extends ObjectiveC.NSObject{
    /**
     * The stores the request should be sent to.
     */
    affectedStores: CoreData.NSPersistentStore[]
    /**
     * The type of the fetch request.
     */
    requestType: CoreData.NSPersistentStoreRequestType
    constructor();
}