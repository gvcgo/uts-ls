import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing the difference between two ordered collections.
 */
export class NSOrderedCollectionDifference extends ObjectiveC.NSObject{
    /**
     * Creates an ordered collection difference from arrays of inserted and removed objects with corresponding sets of indices, in addition to an array of ordered collection changes.
     * @paramLabel changes
     */
    constructor(changes: Foundation.NSOrderedCollectionChange[]);
    /**
     * Creates an ordered collection difference from arrays of inserted and removed objects with corresponding sets of indices, in addition to an array of ordered collection changes.
     * @paramLabel insert
     * @paramLabel insertedObjects
     * @paramLabel remove
     * @paramLabel removedObjects
     * @paramLabel additionalChanges
     */
    constructor(insert: Foundation.IndexSet, insertedObjects: any[], remove: Foundation.IndexSet, removedObjects: any[], additionalChanges: Foundation.NSOrderedCollectionChange[]);
    /**
     * Creates an ordered collection difference from arrays of inserted and removed objects with corresponding sets of indices, in addition to an array of ordered collection changes.
     * @paramLabel insert
     * @paramLabel insertedObjects
     * @paramLabel remove
     * @paramLabel removedObjects
     */
    constructor(insert: Foundation.IndexSet, insertedObjects: any[], remove: Foundation.IndexSet, removedObjects: any[]);
    /**
     * A collection of insertion change objects.
     */
    insertions: Foundation.NSOrderedCollectionChange[]
    /**
     * A collection of removal change objects.
     */
    removals: Foundation.NSOrderedCollectionChange[]
    /**
     * A Boolean value that indicates if the difference has changes.
     */
    hasChanges: Swift.Bool
    /**
     * Create a new ordered collection difference by mapping over this difference’s members, processing the change objects with the block provided.
     * @paramLabel _
     */
    transformingChanges(param1: (param0: (Foundation.NSOrderedCollectionChange))=> Foundation.NSOrderedCollectionChange): Swift.CollectionDifference<any>;
    /**
     * Calculate the difference between two objects in the reverse direction of comparison.
     */
    inverse(): NSOrderedCollectionDifference;
    /**
     * Creates an ordered collection difference from arrays of inserted and removed objects with corresponding sets of indices, in addition to an array of ordered collection changes.
     */
    constructor();
}