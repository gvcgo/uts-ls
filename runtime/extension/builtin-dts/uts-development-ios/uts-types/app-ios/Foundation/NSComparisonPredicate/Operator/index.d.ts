export namespace NSComparisonPredicate{
    /**
     * Defines the type of comparison for a comparison predicate.
     */
    export enum Operator{
        lessThan,
        lessThanOrEqualTo,
        greaterThan,
        greaterThanOrEqualTo,
        equalTo,
        notEqualTo,
        matches,
        like,
        beginsWith,
        endsWith,
        in,
        customSelector,
        contains,
        between,
    }
}