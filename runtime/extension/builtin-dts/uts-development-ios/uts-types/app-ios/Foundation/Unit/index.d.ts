import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An abstract class representing a unit of measure. 
 */
export class Unit extends ObjectiveC.NSObject{
    /**
     * The symbolic representation of the unit.
     */
    symbol: Swift.String
    /**
     * Initializes a new unit with the specified symbol.
     * @paramLabel symbol
     */
    constructor(symbol: Swift.String);
}