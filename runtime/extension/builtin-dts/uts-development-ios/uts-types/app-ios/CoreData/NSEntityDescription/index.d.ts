import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * A description of an entity in Core Data.
 */
export class NSEntityDescription extends ObjectiveC.NSObject{
    /**
     * Returns the entity with the specified name from the managed object model associated with the specified managed object context’s persistent store coordinator.
     * @paramLabel forEntityName
     * @paramLabel in
     */
    static entity(forEntityName: Swift.String, _in: CoreData.NSManagedObjectContext): CoreData.NSEntityDescription;
    /**
     * Creates, configures, and returns an instance of the class for the entity with a given name.
     * @paramLabel forEntityName
     * @paramLabel into
     */
    static insertNewObject(forEntityName: Swift.String, into: CoreData.NSManagedObjectContext): CoreData.NSManagedObject;
    /**
     * The managed object model with which the receiver is associated.
     */
    managedObjectModel: CoreData.NSManagedObjectModel
    /**
     * The name of the class that represents the receiver’s entity.
     */
    managedObjectClassName: Swift.String
    /**
     * The entity name of the receiver.
     */
    name: Swift.String
    /**
     * A Boolean value that indicates whether the receiver represents an abstract entity.
     */
    isAbstract: Swift.Bool
    /**
     * A dictionary containing the receiver’s sub-entities.
     */
    subentitiesByName: 
    /**
     * An array containing the sub-entities of the receiver.
     */
    subentities: CoreData.NSEntityDescription[]
    /**
     * The super-entity of the receiver.
     */
    superentity: CoreData.NSEntityDescription
    /**
     * A dictionary containing the properties of the receiver.
     */
    propertiesByName: 
    /**
     * An array containing the properties of the receiver.
     */
    properties: CoreData.NSPropertyDescription[]
    /**
     * The user info dictionary of the receiver.
     */
    userInfo: 
    /**
     * The attributes of the receiver in a dictionary.
     */
    attributesByName: 
    /**
     * The relationships of the receiver in a dictionary.
     */
    relationshipsByName: 
    /**
     * Returns an array containing the relationships of the receiver where the entity description of the relationship is a given entity. 
     * @paramLabel forDestination
     */
    relationships(forDestination: CoreData.NSEntityDescription): CoreData.NSRelationshipDescription[];
    /**
     * Returns a Boolean value that indicates whether the receiver is a sub-entity of another given entity.
     * @paramLabel entity
     */
    isKindOf(entity: CoreData.NSEntityDescription): Swift.Bool;
    /**
     * The version hash for the receiver.
     */
    versionHash: Foundation.Data
    /**
     * The version hash modifier for the receiver.
     */
    versionHashModifier: Swift.String
    /**
     * The renaming identifier for the receiver.
     */
    renamingIdentifier: Swift.String
    /**
     * An array of fetch index descriptions for the entity.
     */
    indexes: CoreData.NSFetchIndexDescription[]
    /**
     * An array of arrays that contains one or more attributes with a value that must be unique over the instances of that entity.
     */
    uniquenessConstraints: any[][]
    /**
     * The compound indexes for the entity as an array of arrays.
     */
    compoundIndexes: any[][]
    /**
     * The expression that computes the CoreSpotlight display name for instances of the entity.
     */
    coreSpotlightDisplayNameExpression: Foundation.NSExpression
    constructor();
}