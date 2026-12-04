import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A class that adopts the decimal number behaviors protocol. 
 */
export class NSDecimalNumberHandler extends ObjectiveC.NSObject{
    /**
     * Returns the default instance of 
.
     */
    static default: Foundation.NSDecimalNumberHandler
    /**
     * Returns an 
 object initialized so it behaves as specified by the method’s arguments.
     * @paramLabel roundingMode
     * @paramLabel scale
     * @paramLabel raiseOnExactness
     * @paramLabel raiseOnOverflow
     * @paramLabel raiseOnUnderflow
     * @paramLabel raiseOnDivideByZero
     */
    constructor(roundingMode: Foundation.NSDecimalNumber.RoundingMode, scale: Swift.Int16, raiseOnExactness: Swift.Bool, raiseOnOverflow: Swift.Bool, raiseOnUnderflow: Swift.Bool, raiseOnDivideByZero: Swift.Bool);
    /**
     * Returns an 
 object initialized so it behaves as specified by the method’s arguments.
     */
    constructor();
}