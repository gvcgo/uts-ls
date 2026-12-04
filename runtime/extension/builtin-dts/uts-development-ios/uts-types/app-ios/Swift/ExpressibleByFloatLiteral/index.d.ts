import * as Swift from 'Swift';
import * as Self from 'Self';

export interface ExpressibleByFloatLiteral<Self.FloatLiteralType>{
    /**
     * Creates an instance initialized to the specified floating-point value.
     * @paramLabel floatLiteral
     */
    constructor<ExpressibleByFloatLiteral>(floatLiteral: Self.FloatLiteralType);
}