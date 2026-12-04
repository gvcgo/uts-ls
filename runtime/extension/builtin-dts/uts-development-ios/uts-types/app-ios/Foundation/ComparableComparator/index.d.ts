import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class ComparableComparator<Compared>{
    /**
     * The sort order that the comparator uses to compare.
     */
    order: Foundation.SortOrder
    /**
     * Provides the relative ordering of two elements.
     * @paramLabel _
     * @paramLabel _
     */
    compare<Compared>(param1: Compared, param2: Compared): Foundation.ComparisonResult;
    /**
     * Hashes the essential components of the comparator by feeding them into the specified hash function.
     * @paramLabel into
     */
    hash<Compared>(into: Swift.Hasher): void;
    /**
     * The hashed value of the comparator.
     */
    hashValue: Swift.Int
}