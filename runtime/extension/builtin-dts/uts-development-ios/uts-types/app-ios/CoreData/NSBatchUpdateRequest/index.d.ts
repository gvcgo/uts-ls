import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * A request to Core Data to do a batch update of data in a persistent store without loading any data into memory.
 */
export class NSBatchUpdateRequest extends CoreData.NSPersistentStoreRequest{
    /**
     * Creates a batch-update request for a named managed entity.
     * @paramLabel entityName
     */
    constructor(entityName: Swift.String);
    /**
     * Creates a batch-update request for a named managed entity.
     * @paramLabel entity
     */
    constructor(entity: CoreData.NSEntityDescription);
    /**
     * The name of the managed entity to update data for.
     */
    entityName: Swift.String
    /**
     * The managed entity to update data for.
     */
    entity: CoreData.NSEntityDescription
    /**
     * A predicate that identifies the objects to update.
     */
    predicate: Foundation.NSPredicate
    /**
     * A Boolean value that indicates whether to update subentities.
     */
    includesSubentities: Swift.Bool
    /**
     * The type of result that Core Data returns from the request.
     */
    resultType: CoreData.NSBatchUpdateRequestResultType
    /**
     * A dictionary of property description pairs that describe the updates.
     */
    propertiesToUpdate: 
    /**
     * Creates a batch-update request for a named managed entity.
     */
    constructor();
}