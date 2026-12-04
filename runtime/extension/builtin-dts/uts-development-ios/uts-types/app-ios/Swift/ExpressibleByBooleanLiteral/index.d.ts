import * as Swift from 'Swift';
import * as Self from 'Self';

export interface ExpressibleByBooleanLiteral<Self.BooleanLiteralType>{
    /**
     * Creates an instance initialized to the given Boolean value.
     * @paramLabel booleanLiteral
     */
    constructor<ExpressibleByBooleanLiteral>(booleanLiteral: Self.BooleanLiteralType);
}