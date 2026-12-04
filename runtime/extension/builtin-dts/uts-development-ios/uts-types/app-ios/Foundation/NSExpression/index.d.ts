export * from "./ExpressionType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An expression for use in a comparison predicate.
 */
export class NSExpression extends ObjectiveC.NSObject{
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel format
     * @paramLabel argumentArray
     */
    constructor(format: Swift.String, argumentArray: any[]);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel format
     * @paramLabel arguments
     */
    constructor(format: Swift.String, arguments: Swift.CVaListPointer);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel forConstantValue
     */
    constructor(forConstantValue: any);
    /**
     * Creates an expression that represents the object you’re evaluating.
     */
    static expressionForEvaluatedObject(): Foundation.NSExpression;
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel forVariable
     */
    constructor(forVariable: Swift.String);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel forKeyPath
     */
    constructor(forKeyPath: Swift.String);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel forFunction
     * @paramLabel arguments
     */
    constructor(forFunction: Swift.String, arguments: any[]);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel forAggregate
     */
    constructor(forAggregate: Foundation.NSExpression[]);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel forUnionSet
     * @paramLabel with
     */
    constructor(forUnionSet: Foundation.NSExpression, _with: Foundation.NSExpression);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel forIntersectSet
     * @paramLabel with
     */
    constructor(forIntersectSet: Foundation.NSExpression, _with: Foundation.NSExpression);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel forMinusSet
     * @paramLabel with
     */
    constructor(forMinusSet: Foundation.NSExpression, _with: Foundation.NSExpression);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel forSubquery
     * @paramLabel usingIteratorVariable
     * @paramLabel predicate
     */
    constructor(forSubquery: Foundation.NSExpression, usingIteratorVariable: Swift.String, predicate: Foundation.NSPredicate);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel forFunction
     * @paramLabel selectorName
     * @paramLabel arguments
     */
    constructor(forFunction: Foundation.NSExpression, selectorName: Swift.String, arguments: any[]);
    /**
     * Creates an expression that represents any key for a Spotlight query.
     */
    static expressionForAnyKey(): Foundation.NSExpression;
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel block
     * @paramLabel arguments
     */
    constructor(block: (param0: [any, Foundation.NSExpression[], Foundation.NSMutableDictionary])=> any, arguments: Foundation.NSExpression[]);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel forConditional
     * @paramLabel trueExpression
     * @paramLabel falseExpression
     */
    constructor(forConditional: Foundation.NSPredicate, trueExpression: Foundation.NSExpression, falseExpression: Foundation.NSExpression);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel expressionType
     */
    constructor(expressionType: Foundation.NSExpression.ExpressionType);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The expression type for the expression.
     */
    expressionType: Foundation.NSExpression.ExpressionType
    /**
     * The constant value of the expression.
     */
    constantValue: any
    /**
     * The key path for the expression.
     */
    keyPath: Swift.String
    /**
     * The function for the expression.
     */
    function: Swift.String
    /**
     * The variable for the expression.
     */
    variable: Swift.String
    /**
     * The operand for the expression.
     */
    operand: Foundation.NSExpression
    /**
     * The arguments for the expression.
     */
    arguments: Foundation.NSExpression[]
    /**
     * The collection of expressions in an aggregate expression, or the collection element of a subquery expression.
     */
    collection: any
    /**
     * The predicate of a subquery expression.
     */
    predicate: Foundation.NSPredicate
    /**
     * The left expression of an aggregate expression.
     */
    left: Foundation.NSExpression
    /**
     * The right expression of an aggregate expression.
     */
    right: Foundation.NSExpression
    /**
     * An expression to evalutate if a conditional expression’s predicate evaluates to true.
     */
    true: Foundation.NSExpression
    /**
     * An expression to evalutate if a conditional expression’s predicate evaluates to false.
     */
    false: Foundation.NSExpression
    /**
     * The block that executes to evaluate the expression.
     */
    expressionBlock: (param0: [any, Foundation.NSExpression[], Foundation.NSMutableDictionary])=> any
    /**
     * Evaluates an expression using a specified object and context.
     * @paramLabel with
     * @paramLabel context
     */
    expressionValue(_with: any, context: Foundation.NSMutableDictionary): any;
    /**
     * Forces a securely decoded expression to allow evaluation.
     */
    allowEvaluation(): void;
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     */
    constructor();
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel format
     * @paramLabel _
     */
    constructor(format: Swift.String, param2: Swift.CVarArg[]);
    /**
     * Creates an expression that returns the result of invoking a selector with a specified name using specified arguments.
     * @paramLabel forKeyPath
     */
    constructor<Root, Value>(forKeyPath: Swift.KeyPath<Root, Value>);
}