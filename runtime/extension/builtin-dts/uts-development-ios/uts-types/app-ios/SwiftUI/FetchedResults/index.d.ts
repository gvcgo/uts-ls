import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A collection of results retrieved from a Core Data store.
 */
export class FetchedResults<Result>{
    /**
     * The request’s sort descriptors, accessed as reference types.
     */
    nsSortDescriptors: Foundation.NSSortDescriptor[]
    /**
     * The request’s predicate.
     */
    nsPredicate: Foundation.NSPredicate
    /**
     * The index of the first entity in the results collection.
     */
    startIndex: Swift.Int
    /**
     * The index that’s one greater than the last valid subscript argument.
     */
    endIndex: Swift.Int
    /**
     * The request’s sort descriptors, accessed as value types.
     */
    sortDescriptors: Foundation.SortDescriptor<Result>[]
}