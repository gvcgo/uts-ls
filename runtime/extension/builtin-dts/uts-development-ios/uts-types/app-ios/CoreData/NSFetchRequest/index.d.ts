import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

export class NSFetchRequest<ResultType> extends CoreData.NSPersistentStoreRequest{
    /**
     * Initializes a fetch request configured with a given entity name.
     */
    constructor<ResultType>();
    /**
     * Initializes a fetch request configured with a given entity name.
     * @paramLabel entityName
     */
    constructor<ResultType>(entityName: Swift.String);
    /**
     * Executes the fetch request against the managed object context that is associated with the current queue.
     */
    execute<ResultType>(): ResultType[];
    /**
     * The entity specified for the fetch request.
     */
    entity: CoreData.NSEntityDescription
    /**
     * The name of the entity the request is configured to fetch.
     */
    entityName: Swift.String
    /**
     * The predicate of the fetch request.
     */
    predicate: Foundation.NSPredicate
    /**
     * The sort descriptors of the fetch request.
     */
    sortDescriptors: Foundation.NSSortDescriptor[]
    /**
     * The fetch limit of the fetch request.
     */
    fetchLimit: Swift.Int
    /**
     * An array of persistent stores specified for the fetch request.
     */
    affectedStores: CoreData.NSPersistentStore[]
    /**
     * The result type of the fetch request.
     */
    resultType: CoreData.NSFetchRequestResultType
    /**
     * A Boolean value that indicates whether the fetch request includes subentities in the results.
     */
    includesSubentities: Swift.Bool
    /**
     * A Boolean value that indicates whether, when the fetch is executed, property data is obtained from the persistent store.
     */
    includesPropertyValues: Swift.Bool
    /**
     * A Boolean value that indicates whether the objects resulting from a fetch request are faults.
     */
    returnsObjectsAsFaults: Swift.Bool
    /**
     * The relationship key paths to prefetch along with the entity for the request.
     */
    relationshipKeyPathsForPrefetching: Swift.String[]
    /**
     * A Boolean value that indicates whether, when the fetch is executed, it matches against currently unsaved changes in the managed object context.
     */
    includesPendingChanges: Swift.Bool
    /**
     * A Boolean value that indicates whether the fetch request returns only distinct values for the fields specified by 
.
     */
    returnsDistinctResults: Swift.Bool
    /**
     * A collection of either property descriptions or string property names that specify which properties should be returned by the fetch.
     */
    propertiesToFetch: any[]
    /**
     * The fetch offset of the fetch request.
     */
    fetchOffset: Swift.Int
    /**
     * The batch size of the objects specified in the fetch request.
     */
    fetchBatchSize: Swift.Int
    /**
     * A Boolean value that indicates whether the property values of fetched objects will be updated with the current values in the persistent store.
     */
    shouldRefreshRefetchedObjects: Swift.Bool
    /**
     * An array of objects that indicates how data should be grouped before a select statement is run in a SQL database.
     */
    propertiesToGroupBy: any[]
    /**
     * The predicate used to filter rows being returned by a query containing a GROUP BY directive.
     */
    havingPredicate: Foundation.NSPredicate
}