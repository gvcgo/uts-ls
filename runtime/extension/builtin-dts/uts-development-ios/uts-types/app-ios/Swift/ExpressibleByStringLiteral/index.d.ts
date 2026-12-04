import * as Swift from 'Swift';
import * as Self from 'Self';

export interface ExpressibleByStringLiteral<ExpressibleByStringLiteral, Self.StringLiteralType> extends ExpressibleByExtendedGraphemeClusterLiteral, ExpressibleByUnicodeScalarLiteral{
    /**
     * Creates an instance initialized to the given string value.
     * @paramLabel stringLiteral
     */
    constructor<ExpressibleByStringLiteral>(stringLiteral: Self.StringLiteralType);
    /**
     * Creates an instance initialized to the given string value.
     * @paramLabel extendedGraphemeClusterLiteral
     */
    constructor<ExpressibleByStringLiteral>(extendedGraphemeClusterLiteral: Self.StringLiteralType);
}