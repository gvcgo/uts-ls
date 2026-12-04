import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';
import * as Swift from 'Swift';

/**
 * A request to insert a batch of data in a persistent store.
 */
export class NSBatchInsertRequest extends CoreData.NSPersistentStoreRequest{
    /**
     * The name of the managed entity to insert data into.
     */
    entityName: Swift.String
    /**
     * The managed entity to insert data into.
     */
    entity: CoreData.NSEntityDescription
    /**
     * An array of dictionaries that represents the objects to insert with the keys as attribute names and their assigned values.
     */
    objectsToInsert: []
    /**
     * A closure that provides a dictionary for your app to insert data into.
     */
    dictionaryHandler: (param0: (Foundation.NSMutableDictionary))=> Swift.Bool
    /**
     * A closure that provides a managed object for your app to insert data into.
     */
    managedObjectHandler: (param0: (CoreData.NSManagedObject))=> Swift.Bool
    /**
     * The type of result that Core Data returns from this request.
     */
    resultType: CoreData.NSBatchInsertRequestResultType
    /**
     * Creates a Core Data batch-insertion request.
     */
    constructor();
    /**
     * Creates a Core Data batch-insertion request.
     * @paramLabel entityName
     * @paramLabel objects
     */
    constructor(entityName: Swift.String, objects: []);
    /**
     * Creates a Core Data batch-insertion request.
     * @paramLabel entity
     * @paramLabel objects
     */
    constructor(entity: CoreData.NSEntityDescription, objects: []);
    /**
     * Creates a Core Data batch-insertion request.
     * @paramLabel entity
     * @paramLabel dictionaryHandler
     */
    constructor(entity: CoreData.NSEntityDescription, dictionaryHandler: (param0: (Foundation.NSMutableDictionary))=> Swift.Bool);
    /**
     * Creates a Core Data batch-insertion request.
     * @paramLabel entity
     * @paramLabel managedObjectHandler
     */
    constructor(entity: CoreData.NSEntityDescription, managedObjectHandler: (param0: (CoreData.NSManagedObject))=> Swift.Bool);
    /**
     * Creates a Core Data batch-insertion request.
     * @paramLabel entityName
     * @paramLabel dictionaryHandler
     */
    constructor(entityName: Swift.String, dictionaryHandler: (param0: (Foundation.NSMutableDictionary))=> Swift.Bool);
    /**
     * Creates a Core Data batch-insertion request.
     * @paramLabel entityName
     * @paramLabel managedObjectHandler
     */
    constructor(entityName: Swift.String, managedObjectHandler: (param0: (CoreData.NSManagedObject))=> Swift.Bool);
}