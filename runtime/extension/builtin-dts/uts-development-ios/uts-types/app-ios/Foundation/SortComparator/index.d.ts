import * as Swift from 'Swift';
import * as Self from 'Self';
import * as Foundation from 'Foundation';

/**
 * A comparison algorithm for a specified type.
 */
export interface SortComparator<SortComparator> extends Hashable, Equatable{
    /**
     * Provides the relative ordering of two elements based on the sort order of the comparator.
     * @paramLabel _
     * @paramLabel _
     */
    compare<SortComparator>(param1: Self.Compared, param2: Self.Compared): Foundation.ComparisonResult;
    /**
     * The sort order that the comparator uses to compare.
     */
    order: Foundation.SortOrder
    /**
     * A comparator that compares a string using a localized, numeric comparison in the current locale.
     */
    /**
     * A comparator that compares a string using a localized comparison in the current locale.
     */
}

export namespace SortComparator{
    export var localizedStandard: Swift.String.Comparator
    export var localized: Swift.String.Comparator
}