import * as Foundation from 'Foundation';

export namespace FetchRequest{
    /**
     * The request’s configurable properties.
     */
    export class Configuration<Result>{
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