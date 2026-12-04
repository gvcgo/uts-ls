export * from "./LogicalType"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * A specialized predicate that evaluates logical combinations of other predicates.
 */
export class NSCompoundPredicate extends Foundation.NSPredicate{
    /**
     * Creates a predicate by decoding from the coder you specify.
     * @paramLabel type
     * @paramLabel subpredicates
     */
    constructor(type: Foundation.NSCompoundPredicate.LogicalType, subpredicates: Foundation.NSPredicate[]);
    /**
     * Creates a predicate by decoding from the coder you specify.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The predicate type for the receiver.
     */
    compoundPredicateType: Foundation.NSCompoundPredicate.LogicalType
    /**
     * The receiver’s subpredicates.
     */
    subpredicates: any[]
    /**
     * Creates a predicate by decoding from the coder you specify.
     * @paramLabel andPredicateWithSubpredicates
     */
    constructor(andPredicateWithSubpredicates: Foundation.NSPredicate[]);
    /**
     * Creates a predicate by decoding from the coder you specify.
     * @paramLabel orPredicateWithSubpredicates
     */
    constructor(orPredicateWithSubpredicates: Foundation.NSPredicate[]);
    /**
     * Creates a predicate by decoding from the coder you specify.
     * @paramLabel notPredicateWithSubpredicate
     */
    constructor(notPredicateWithSubpredicate: Foundation.NSPredicate);
    /**
     * Creates a predicate by decoding from the coder you specify.
     */
    constructor();
}