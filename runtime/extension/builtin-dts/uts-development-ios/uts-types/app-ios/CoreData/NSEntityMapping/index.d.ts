import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';
import * as Swift from 'Swift';

/**
 * A mapping instance that specifies how to map an entity from a source to a destination managed object model.
 */
export class NSEntityMapping extends ObjectiveC.NSObject{
    /**
     * The name of the entity mapping.
     */
    name: Swift.String
    /**
     * The mapping type for the entity mapping.
     */
    mappingType: CoreData.NSEntityMappingType
    /**
     * The source entity name for the entity mapping.
     */
    sourceEntityName: Swift.String
    /**
     * The version hash of the source entity for the entity mapping.
     */
    sourceEntityVersionHash: Foundation.Data
    /**
     * The destination entity name for the entity mapping.
     */
    destinationEntityName: Swift.String
    /**
     * The version hash for the destination entity for the entity mapping.
     */
    destinationEntityVersionHash: Foundation.Data
    /**
     * The array of attribute mappings for the entity mapping.
     */
    attributeMappings: CoreData.NSPropertyMapping[]
    /**
     * The array of relationship mappings for the entity mapping.
     */
    relationshipMappings: CoreData.NSPropertyMapping[]
    /**
     * The source expression for the entity mapping.
     */
    sourceExpression: Foundation.NSExpression
    /**
     * The user info dictionary for the entity mapping.
     */
    userInfo: 
    /**
     * The class name of the migration policy for the entity mapping.
     */
    entityMigrationPolicyClassName: Swift.String
    constructor();
}