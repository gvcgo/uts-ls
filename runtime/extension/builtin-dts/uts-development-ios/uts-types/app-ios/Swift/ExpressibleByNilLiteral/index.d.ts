import * as Swift from 'Swift';

export interface ExpressibleByNilLiteral{
    /**
     * Creates an instance initialized with 
.
     * @paramLabel nilLiteral
     */
    constructor<ExpressibleByNilLiteral>(nilLiteral: void);
}