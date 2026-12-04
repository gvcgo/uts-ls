export * from "./Operator"
export * from "./Modifier"
export * from "./Options"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * A specialized predicate for comparing expressions.
 */
export class NSComparisonPredicate extends Foundation.NSPredicate{
    /**
     * Creates a predicate by decoding from the coder you specify.
     * @paramLabel leftExpression
     * @paramLabel rightExpression
     * @paramLabel modifier
     * @paramLabel type
     * @paramLabel options
     */
    constructor(leftExpression: Foundation.NSExpression, rightExpression: Foundation.NSExpression, modifier: Foundation.NSComparisonPredicate.Modifier, type: Foundation.NSComparisonPredicate.Operator, options: Foundation.NSComparisonPredicate.Options);
    /**
     * Creates a predicate by decoding from the coder you specify.
     * @paramLabel leftExpression
     * @paramLabel rightExpression
     * @paramLabel customSelector
     */
    constructor(leftExpression: Foundation.NSExpression, rightExpression: Foundation.NSExpression, customSelector: ObjectiveC.Selector);
    /**
     * Creates a predicate by decoding from the coder you specify.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The predicate type for the receiver.
     */
    predicateOperatorType: Foundation.NSComparisonPredicate.Operator
    /**
     * The comparison predicate modifier for the receiver.
     */
    comparisonPredicateModifier: Foundation.NSComparisonPredicate.Modifier
    /**
     * The left expression for the receiver.
     */
    leftExpression: Foundation.NSExpression
    /**
     * The right expression for the receiver.
     */
    rightExpression: Foundation.NSExpression
    /**
     * The selector for the receiver.
     */
    customSelector: ObjectiveC.Selector
    /**
     * The options to use for the receiver.
     */
    options: Foundation.NSComparisonPredicate.Options
    /**
     * Creates a predicate by decoding from the coder you specify.
     */
    constructor();
}