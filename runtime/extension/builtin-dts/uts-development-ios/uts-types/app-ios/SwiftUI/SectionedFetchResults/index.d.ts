export * from "./Section"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A collection of results retrieved from a Core Data persistent store,
 
grouped into sections.
 */
export class SectionedFetchResults<SectionIdentifier, Result>{
    /**
     * The request’s sort descriptors, accessed as reference types.
     */
    nsSortDescriptors: Foundation.NSSortDescriptor[]
    /**
     * The request’s predicate.
     */
    nsPredicate: Foundation.NSPredicate
    /**
     * The key path that the system uses to group fetched results into sections.
     */
    sectionIdentifier: Swift.KeyPath<Result, SectionIdentifier>
    /**
     * The index of the first section in the results collection.
     */
    startIndex: Swift.Int
    /**
     * The index that’s one greater than that of the last section.
     */
    endIndex: Swift.Int
    /**
     * The request’s sort descriptors, accessed as value types.
     */
    sortDescriptors: Foundation.SortDescriptor<Result>[]
}