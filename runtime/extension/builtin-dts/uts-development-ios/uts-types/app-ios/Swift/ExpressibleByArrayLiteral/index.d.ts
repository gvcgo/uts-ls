import * as Swift from 'Swift';
import * as Self from 'Self';

export interface ExpressibleByArrayLiteral{
    /**
     * Creates an instance initialized with the given elements.
     * @paramLabel arrayLiteral
     */
    constructor<ExpressibleByArrayLiteral>(arrayLiteral: Self.ArrayLiteralElement[]);
}