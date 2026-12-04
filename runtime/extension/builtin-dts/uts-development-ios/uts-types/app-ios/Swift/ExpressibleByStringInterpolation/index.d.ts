import * as Swift from 'Swift';
import * as Self from 'Self';

export interface ExpressibleByStringInterpolation<ExpressibleByStringInterpolation, Self.StringInterpolation> extends ExpressibleByStringLiteral, ExpressibleByExtendedGraphemeClusterLiteral, ExpressibleByUnicodeScalarLiteral{
    /**
     * Creates an instance from a string interpolation.
     * @paramLabel stringInterpolation
     */
    constructor<ExpressibleByStringInterpolation>(stringInterpolation: Self.StringInterpolation);
    /**
     * Creates an instance from a string interpolation.
     * @paramLabel stringInterpolation
     */
    constructor<ExpressibleByStringInterpolation>(stringInterpolation: Swift.DefaultStringInterpolation);
}