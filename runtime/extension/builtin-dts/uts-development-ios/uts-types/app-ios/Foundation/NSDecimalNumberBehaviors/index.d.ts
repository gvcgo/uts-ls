import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A protocol that declares three methods that control the discretionary aspects of working with decimal numbers.
 */
export interface NSDecimalNumberBehaviors<NSDecimalNumberBehaviors>{
    /**
     * Returns the way that 
's 
 methods round their return values.
     */
    roundingMode<NSDecimalNumberBehaviors>(): Foundation.NSDecimalNumber.RoundingMode;
    /**
     * Returns the number of digits allowed after the decimal separator. 
     */
    scale<NSDecimalNumberBehaviors>(): Swift.Int16;
    /**
     * Specifies what an 
 object will do when it encounters an error.
     * @paramLabel _
     * @paramLabel error
     * @paramLabel leftOperand
     * @paramLabel rightOperand
     */
    exceptionDuringOperation<NSDecimalNumberBehaviors>(param1: ObjectiveC.Selector, error: Foundation.NSDecimalNumber.CalculationError, leftOperand: Foundation.NSDecimalNumber, rightOperand: Foundation.NSDecimalNumber): Foundation.NSDecimalNumber;
}