import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * A description of a property of a Core Data entity.
 */
export class NSPropertyDescription extends ObjectiveC.NSObject{
    /**
     * The entity description of the receiver.
     */
    entity: CoreData.NSEntityDescription
    /**
     * The name of the receiver.
     */
    name: Swift.String
    /**
     * A Boolean value that indicates whether the receiver is optional.
     */
    isOptional: Swift.Bool
    /**
     * A Boolean value that indicates whether the receiver is transient.
     */
    isTransient: Swift.Bool
    /**
     * The validation predicates of the receiver.
     */
    validationPredicates: Foundation.NSPredicate[]
    /**
     * The error strings associated with the receiver’s validation predicates.
     */
    validationWarnings: any[]
    /**
     * Sets the validation predicates and warnings of the receiver.
     * @paramLabel _
     * @paramLabel withValidationWarnings
     */
    setValidationPredicates(param1: Foundation.NSPredicate[], withValidationWarnings: Swift.String[]): void;
    /**
     * The user info dictionary of the receiver.
     */
    userInfo: 
    /**
     * A Boolean value that indicates whether the receiver should be indexed for searching.
     */
    isIndexed: Swift.Bool
    /**
     * The version hash for the receiver.
     */
    versionHash: Foundation.Data
    /**
     * The version hash modifier for the receiver.
     */
    versionHashModifier: Swift.String
    /**
     * A Boolean value that indicates whether Core Data adds the property’s value to the Core Spotlight index.
     */
    isIndexedBySpotlight: Swift.Bool
    /**
     * A Boolean value that indicates whether to write the property’s data in an external record file that corresponds to the managed object.
     */
    isStoredInExternalRecord: Swift.Bool
    /**
     * The renaming identifier for the receiver.
     */
    renamingIdentifier: Swift.String
    constructor();
}