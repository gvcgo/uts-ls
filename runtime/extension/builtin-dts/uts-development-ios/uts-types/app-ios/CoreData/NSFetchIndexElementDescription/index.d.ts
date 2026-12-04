import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * Description of an Index Element
 */
export class NSFetchIndexElementDescription extends ObjectiveC.NSObject{
    /**
     * Creates an index element description using the specified property description and collation type.
     * @paramLabel property
     * @paramLabel collationType
     */
    constructor(property: CoreData.NSPropertyDescription, collationType: CoreData.NSFetchIndexElementType);
    /**
     * A property description.
     */
    property: CoreData.NSPropertyDescription
    /**
     * The specified name in the property description.
     */
    propertyName: Swift.String
    /**
     * The type of collation that the index element uses, either binary or R-tree.
     */
    collationType: CoreData.NSFetchIndexElementType
    /**
     * A Boolean value that controls whether an index that supports direction is an ascending or descending index.
     */
    isAscending: Swift.Bool
    indexDescription: CoreData.NSFetchIndexDescription
    /**
     * Creates an index element description using the specified property description and collation type.
     */
    constructor();
}