import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';
import * as Foundation from 'Foundation';

/**
 * An object that describes an expression to include with a fetch request.
 */
export class NSExpressionDescription extends CoreData.NSPropertyDescription{
    /**
     * The expression to evaluate.
     */
    expression: Foundation.NSExpression
    /**
     * The attribute type of the expression’s result.
     */
    expressionResultType: CoreData.NSAttributeType
    constructor();
    /**
     * The attribute type of the expression’s result.
     */
    resultType: CoreData.NSAttributeDescription.AttributeType
}