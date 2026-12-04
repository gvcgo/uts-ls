import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * The description of the index.
 */
export class NSFetchIndexDescription extends ObjectiveC.NSObject{
    /**
     * Creates a fetch index description using the specified name and element descriptions.
     * @paramLabel name
     * @paramLabel elements
     */
    constructor(name: Swift.String, elements: CoreData.NSFetchIndexElementDescription[]);
    /**
     * The name of the fetch index description.
     */
    name: Swift.String
    /**
     * An array of fetch index element descriptions.
     */
    elements: CoreData.NSFetchIndexElementDescription[]
    /**
     * The entity description for the fetch index description.
     */
    entity: CoreData.NSEntityDescription
    /**
     * A predicate that selects rows for indexing, if the index is a partial index.
     */
    partialIndexPredicate: Foundation.NSPredicate
    /**
     * Creates a fetch index description using the specified name and element descriptions.
     */
    constructor();
}