import * as Swift from 'Swift';
import * as Self from 'Self';

export interface ExpressibleByIntegerLiteral<Self.IntegerLiteralType>{
    /**
     * Creates an instance initialized to the specified integer value.
     * @paramLabel integerLiteral
     */
    constructor<ExpressibleByIntegerLiteral>(integerLiteral: Self.IntegerLiteralType);
    /**
     * Creates an instance initialized to the specified integer value.
     * @paramLabel integerLiteral
     */
    constructor<ExpressibleByIntegerLiteral>(integerLiteral: ExpressibleByIntegerLiteral);
}