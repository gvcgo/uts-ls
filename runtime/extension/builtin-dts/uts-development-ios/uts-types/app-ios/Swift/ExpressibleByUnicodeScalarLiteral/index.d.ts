import * as Swift from 'Swift';
import * as Self from 'Self';

export interface ExpressibleByUnicodeScalarLiteral<Self.UnicodeScalarLiteralType>{
    /**
     * Creates an instance initialized to the given value.
     * @paramLabel unicodeScalarLiteral
     */
    constructor<ExpressibleByUnicodeScalarLiteral>(unicodeScalarLiteral: Self.UnicodeScalarLiteralType);
}