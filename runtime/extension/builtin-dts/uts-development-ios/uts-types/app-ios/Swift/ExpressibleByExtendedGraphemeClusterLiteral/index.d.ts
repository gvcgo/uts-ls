import * as Swift from 'Swift';
import * as Self from 'Self';

export interface ExpressibleByExtendedGraphemeClusterLiteral<ExpressibleByExtendedGraphemeClusterLiteral, Self.ExtendedGraphemeClusterLiteralType> extends ExpressibleByUnicodeScalarLiteral{
    /**
     * Creates an instance initialized to the given value.
     * @paramLabel extendedGraphemeClusterLiteral
     */
    constructor<ExpressibleByExtendedGraphemeClusterLiteral>(extendedGraphemeClusterLiteral: Self.ExtendedGraphemeClusterLiteralType);
    /**
     * Creates an instance initialized to the given value.
     * @paramLabel unicodeScalarLiteral
     */
    constructor<ExpressibleByExtendedGraphemeClusterLiteral>(unicodeScalarLiteral: Self.ExtendedGraphemeClusterLiteralType);
}