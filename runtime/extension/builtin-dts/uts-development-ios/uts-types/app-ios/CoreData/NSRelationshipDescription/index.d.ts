import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * An object that describes a relationship between two entities.
 */
export class NSRelationshipDescription extends CoreData.NSPropertyDescription{
    /**
     * The type of object the relationship contains.
     */
    destinationEntity: CoreData.NSEntityDescription
    /**
     * The relationship that represents the inverse of the current relationship.
     */
    inverseRelationship: CoreData.NSRelationshipDescription
    /**
     * The maximum number of managed objects the relationship can reference.
     */
    maxCount: Swift.Int
    /**
     * The minimum number of managed objects the relationship can reference.
     */
    minCount: Swift.Int
    /**
     * The rule to apply when you delete the relationship’s owning managed object.
     */
    deleteRule: CoreData.NSDeleteRule
    /**
     * Returns a Boolean value that indicates whether the relationship can contain many managed objects.
     */
    isToMany: Swift.Bool
    /**
     * The relationship’s unique identity.
     */
    versionHash: Foundation.Data
    /**
     * A Boolean value that determines whether the relationship preserves the order of the referenced managed objects.
     */
    isOrdered: Swift.Bool
    constructor();
}