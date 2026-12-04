import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An immutable description of how to order a collection of objects according to a property common to all the objects.
 */
export class NSSortDescriptor extends ObjectiveC.NSObject{
    /**
     * Creates a sort descriptor by decoding from the coder you specify.
     * @paramLabel key
     * @paramLabel ascending
     */
    constructor(key: Swift.String, ascending: Swift.Bool);
    /**
     * Creates a sort descriptor by decoding from the coder you specify.
     * @paramLabel key
     * @paramLabel ascending
     * @paramLabel selector
     */
    constructor(key: Swift.String, ascending: Swift.Bool, selector: ObjectiveC.Selector);
    /**
     * Creates a sort descriptor by decoding from the coder you specify.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The key that specifies the property to compare during sorting.
     */
    key: Swift.String
    /**
     * A Boolean value that indicates whether the receiver specifies sorting in ascending order.
     */
    ascending: Swift.Bool
    /**
     * The selector for comparing objects.
     */
    selector: ObjectiveC.Selector
    /**
     * Forces a securely decoded sort descriptor to allow evaluation.
     */
    allowEvaluation(): void;
    /**
     * Creates a sort descriptor by decoding from the coder you specify.
     * @paramLabel key
     * @paramLabel ascending
     * @paramLabel comparator
     */
    constructor(key: Swift.String, ascending: Swift.Bool, comparator: (param0: [any, any])=> Foundation.ComparisonResult);
    /**
     * The comparator for the sort descriptor.
     */
    comparator: (param0: [any, any])=> Foundation.ComparisonResult
    /**
     * Returns a comparison result value that indicates the sort order of two objects.
     * @paramLabel _
     * @paramLabel to
     */
    compare(param1: any, to: any): Foundation.ComparisonResult;
    /**
     * Returns a sort descriptor that reverses the sort order.
     */
    reversedSortDescriptor: any
    /**
     * Creates a sort descriptor by decoding from the coder you specify.
     */
    constructor();
    /**
     * Creates a sort descriptor by decoding from the coder you specify.
     * @paramLabel keyPath
     * @paramLabel ascending
     */
    constructor<Root, Value>(keyPath: Swift.KeyPath<Root, Value>, ascending: Swift.Bool);
    /**
     * Creates a sort descriptor by decoding from the coder you specify.
     * @paramLabel keyPath
     * @paramLabel ascending
     * @paramLabel comparator
     */
    constructor<Root, Value>(keyPath: Swift.KeyPath<Root, Value>, ascending: Swift.Bool, comparator: (param0: [any, any])=> Foundation.ComparisonResult);
    /**
     * The key path that specifies the property to compare during sorting.
     */
    keyPath: Swift.AnyKeyPath
    /**
     * Creates a sort descriptor by decoding from the coder you specify.
     * @paramLabel _
     */
    constructor<Compared>(param1: Foundation.SortDescriptor<Compared>);
}