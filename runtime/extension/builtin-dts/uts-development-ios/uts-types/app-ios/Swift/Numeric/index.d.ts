import * as Self from 'Self';
import * as Swift from 'Swift';

export interface Numeric<Numeric, Self.Magnitude> extends ExpressibleByIntegerLiteral, AdditiveArithmetic, Equatable{
    /**
     * Creates a new instance from the given integer, if it can be represented
 
exactly.
     * @paramLabel exactly
     */
    constructor<Numeric, T>(exactly: T);
    /**
     * The magnitude of this value.
     */
    magnitude: Self.Magnitude
}

export namespace Numeric{
    
    
}