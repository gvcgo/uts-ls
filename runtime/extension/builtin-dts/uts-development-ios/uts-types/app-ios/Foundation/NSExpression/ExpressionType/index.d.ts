export namespace NSExpression{
    /**
     * Defines the possible types of an expression.
     */
    export enum ExpressionType{
        constantValue,
        evaluatedObject,
        variable,
        keyPath,
        function,
        unionSet,
        intersectSet,
        minusSet,
        subquery,
        aggregate,
        anyKey,
        block,
        conditional,
    }
}