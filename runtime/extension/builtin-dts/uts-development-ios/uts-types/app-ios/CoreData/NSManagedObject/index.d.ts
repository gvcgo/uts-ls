import * as ObjectiveC from 'ObjectiveC';
import * as Combine from 'Combine';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';
import * as Swift from 'Swift';

/**
 * A base class that implements the behavior for a Core Data model object.
 */
export class NSManagedObject extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether to mark instances of the class as having changes when an unmodeled property changes.
     */
    static contextShouldIgnoreUnmodeledPropertyChanges: Swift.Bool
    /**
     * Returns the entity description that is associated with this subclass.
     */
    static entity(): CoreData.NSEntityDescription;
    /**
     * Initializes a managed object subclass and inserts it into the specified managed object context.
     * @paramLabel entity
     * @paramLabel insertInto
     */
    constructor(entity: CoreData.NSEntityDescription, insertInto: CoreData.NSManagedObjectContext);
    /**
     * Initializes a managed object subclass and inserts it into the specified managed object context.
     * @paramLabel context
     */
    constructor(context: CoreData.NSManagedObjectContext);
    /**
     * The managed object context with which the managed object is registered.
     */
    managedObjectContext: CoreData.NSManagedObjectContext
    /**
     * The entity description of the managed object.
     */
    entity: CoreData.NSEntityDescription
    /**
     * The object ID of the managed object.
     */
    objectID: CoreData.NSManagedObjectID
    /**
     * A Boolean value that indicates whether the managed object has been inserted in a managed object context.
     */
    isInserted: Swift.Bool
    /**
     * A Boolean value that indicates whether the managed object has unsaved changes.
     */
    isUpdated: Swift.Bool
    /**
     * A Boolean value that indicates whether the managed object will be deleted during the next save.
     */
    isDeleted: Swift.Bool
    /**
     * A Boolean value that indicates whether the managed object has been inserted, has been deleted, or has unsaved changes.
     */
    hasChanges: Swift.Bool
    /**
     * A Boolean value that indicates whether the managed object has persistent changes.
     */
    hasPersistentChangedValues: Swift.Bool
    /**
     * A Boolean value that indicates whether the managed object is a fault.
     */
    isFault: Swift.Bool
    /**
     * Returns a Boolean value that indicates whether the relationship for a given key is a fault.
     * @paramLabel forRelationshipNamed
     */
    hasFault(forRelationshipNamed: Swift.String): Swift.Bool;
    /**
     * Returns the object IDs for all of the managed objects that are in the named relationship.
     * @paramLabel forRelationshipNamed
     */
    objectIDs(forRelationshipNamed: Swift.String): CoreData.NSManagedObjectID[];
    /**
     * The faulting state of the managed object.
     */
    faultingState: Swift.Int
    /**
     * Provides support for key-value observing access notification.
     * @paramLabel forKey
     */
    willAccessValue(forKey: Swift.String): void;
    /**
     * Provides support for key-value observing access notification.
     * @paramLabel forKey
     */
    didAccessValue(forKey: Swift.String): void;
    /**
     * Provides an opportunity to respond when a change is about to be made to a specified to-many relationship.
     * @paramLabel forKey
     */
    willChangeValue(forKey: Swift.String): void;
    /**
     * Provides an opportunity to respond when a change was made to a specified to-many relationship.
     * @paramLabel forKey
     */
    didChangeValue(forKey: Swift.String): void;
    /**
     * Provides an opportunity to respond when a change is about to be made to a specified to-many relationship.
     * @paramLabel forKey
     * @paramLabel withSetMutation
     * @paramLabel using
     */
    willChangeValue(forKey: Swift.String, withSetMutation: Foundation.NSKeyValueSetMutationKind, using: Swift.Set<Swift.AnyHashable>): void;
    /**
     * Provides an opportunity to respond when a change was made to a specified to-many relationship.
     * @paramLabel forKey
     * @paramLabel withSetMutation
     * @paramLabel using
     */
    didChangeValue(forKey: Swift.String, withSetMutation: Foundation.NSKeyValueSetMutationKind, using: Swift.Set<Swift.AnyHashable>): void;
    /**
     * Provides an opportunity to add code into the life cycle of the managed object when fufilling it from a fault.
     */
    awakeFromFetch(): void;
    /**
     * Provides an opportunity to add code into the life cycle of the managed object when initially creating it.
     */
    awakeFromInsert(): void;
    /**
     * Provides an opportunity to add code into the life cycle of the managed object when fulfilling it from a snapshot.
     * @paramLabel fromSnapshotEvents
     */
    awake(fromSnapshotEvents: CoreData.NSSnapshotEventType): void;
    /**
     * Provides an opportunity to add code into the life cycle of the managed object before deleting it.
     */
    prepareForDeletion(): void;
    /**
     * Provides an opportunity to add code into the life cycle of the managed object before saving it.
     */
    willSave(): void;
    /**
     * Provides an opportunity to add code into the life cycle of the managed object after the managed object’s context completes a save operation.
     */
    didSave(): void;
    /**
     * Provides an opportunity to add code into the life cycle of the managed object before converting it to a fault.
     */
    willTurnIntoFault(): void;
    /**
     * Provides an opportunity to add code into the life cycle of the managed object after converting it to a fault.
     */
    didTurnIntoFault(): void;
    /**
     * Returns the value for the property specified by 
.
     * @paramLabel forKey
     */
    value(forKey: Swift.String): any;
    /**
     * Sets the specified property of the managed object to the specified value.
     * @paramLabel _
     * @paramLabel forKey
     */
    setValue(param1: any, forKey: Swift.String): void;
    /**
     * Returns the value for the specified property from the managed object’s private internal storage .
     * @paramLabel forKey
     */
    primitiveValue(forKey: Swift.String): any;
    /**
     * Sets the value of a given property in the managed object's private internal storage.
     * @paramLabel _
     * @paramLabel forKey
     */
    setPrimitiveValue(param1: any, forKey: Swift.String): void;
    /**
     * Returns a dictionary of the most recent fetched or saved values of the managed object for the properties of the specified keys.
     * @paramLabel forKeys
     */
    committedValues(forKeys: Swift.String[]): ;
    /**
     * Returns a dictionary containing the keys and new values of persistent properties with changes since the last fetching or saving of the managed object.
     */
    changedValues(): ;
    /**
     * Returns a dictionary containing the keys and new values of persistent properties with changes since the last fetching or saving of the managed object.
     */
    changedValuesForCurrentEvent(): ;
    /**
     * Validates a property value for a given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    validateValue(param1: Swift.AutoreleasingUnsafeMutablePointer, forKey: Swift.String): void;
    /**
     * Determines whether the managed object can be deleted in its current state.
     */
    validateForDelete(): void;
    /**
     * Determines whether the managed object can be inserted in its current state.
     */
    validateForInsert(): void;
    /**
     * Determines whether the managed object's current state is valid.
     */
    validateForUpdate(): void;
    /**
     * Initializes a managed object subclass and inserts it into the specified managed object context.
     */
    constructor();
    /**
     * Returns an initialized fetch request with the entity this subclass represents.
     */
    static fetchRequest(): CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>;
    /**
     * A publisher that emits before the object changes.
     */
    objectWillChange: Combine.ObservableObjectPublisher
}