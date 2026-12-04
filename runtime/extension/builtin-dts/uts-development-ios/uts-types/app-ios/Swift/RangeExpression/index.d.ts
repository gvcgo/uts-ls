import * as Self from 'Self';
import * as Swift from 'Swift';

export interface RangeExpression<Self.Bound>{
    /**
     * @paramLabel to
     */
    relative<RangeExpression, C>(to: C): Swift.Range<Self.Bound>;
    /**
     * Returns a Boolean value indicating whether the given element is contained
 
within the range expression.
     * @paramLabel _
     */
    contains<RangeExpression>(param1: Self.Bound): Swift.Bool;
}

export namespace RangeExpression{
    
}