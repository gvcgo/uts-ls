import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class KeyPathComparator<Compared>{
    /**
     * The key path that the comparator uses to compare properties.
     */
    keyPath: Swift.PartialKeyPath<Compared>
    /**
     * The sort order that the comparator uses to compare properties.
     */
    order: Foundation.SortOrder
    /**
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared, Value>(param1: Swift.KeyPath<Compared, Value>, order: Foundation.SortOrder);
    /**
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared, Value>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * @paramLabel _
     * @paramLabel comparator
     */
    constructor<Compared, Value = Comparator.Compared, Comparator>(param1: Swift.KeyPath<Compared, Value>, comparator: Comparator);
    /**
     * @paramLabel _
     * @paramLabel comparator
     */
    constructor<Compared, Value = Comparator.Compared, Comparator>(param1: Swift.KeyPath<Compared>, comparator: Comparator);
    /**
     * @paramLabel _
     * @paramLabel comparator
     * @paramLabel order
     */
    constructor<Compared, Value = Comparator.Compared, Comparator>(param1: Swift.KeyPath<Compared, Value>, comparator: Comparator, order: Foundation.SortOrder);
    /**
     * @paramLabel _
     * @paramLabel comparator
     * @paramLabel order
     */
    constructor<Compared, Value = Comparator.Compared, Comparator>(param1: Swift.KeyPath<Compared>, comparator: Comparator, order: Foundation.SortOrder);
    /**
     * Provides the relative ordering of two items according to the ordering of the properties that the comparator’s key path references.
     * @paramLabel _
     * @paramLabel _
     */
    compare<Compared>(param1: Compared, param2: Compared): Foundation.ComparisonResult;
    /**
     * Hashes the essential components of the key path comparator by feeding them into the specified hash function.
     * @paramLabel into
     */
    hash<Compared>(into: Swift.Hasher): void;
    /**
     * The hashed value of the key path comparator.
     */
    hashValue: Swift.Int
}