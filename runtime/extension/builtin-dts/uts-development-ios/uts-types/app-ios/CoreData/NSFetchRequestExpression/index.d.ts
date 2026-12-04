import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An expression that evaluates the result of a fetch request on a managed object context.
 */
export class NSFetchRequestExpression extends Foundation.NSExpression{
    /**
     * Returns an expression which will evaluate to the result of executing a fetch request on a context.
     * @paramLabel forFetch
     * @paramLabel context
     * @paramLabel countOnly
     */
    static expression(forFetch: Foundation.NSExpression, context: Foundation.NSExpression, countOnly: Swift.Bool): Foundation.NSExpression;
    /**
     * The expression for the receiver’s fetch request.
     */
    requestExpression: Foundation.NSExpression
    /**
     * The expression for the receiver’s managed object context.
     */
    contextExpression: Foundation.NSExpression
    /**
     * Returns a Boolean value that indicates whether the receiver represents a count-only fetch request.
     */
    isCountOnlyRequest: Swift.Bool
    /**
     * @paramLabel expressionType
     */
    constructor(expressionType: Foundation.NSExpression.ExpressionType);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}