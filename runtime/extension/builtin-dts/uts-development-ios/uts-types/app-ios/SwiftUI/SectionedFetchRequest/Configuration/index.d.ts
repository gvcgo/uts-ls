import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace SectionedFetchRequest{
    /**
     * The request’s configurable properties.
     */
    export class Configuration<SectionIdentifier, Result>{
        /**
         * The request’s section identifier key path.
         */
        sectionIdentifier: Swift.KeyPath<Result, SectionIdentifier>
        /**
         * The request’s sort descriptors, accessed as reference types.
         */
        nsSortDescriptors: Foundation.NSSortDescriptor[]
        /**
         * The request’s predicate.
         */
        nsPredicate: Foundation.NSPredicate
        /**
         * The request’s sort descriptors, accessed as value types.
         */
        sortDescriptors: Foundation.SortDescriptor<Result>[]
    }
}