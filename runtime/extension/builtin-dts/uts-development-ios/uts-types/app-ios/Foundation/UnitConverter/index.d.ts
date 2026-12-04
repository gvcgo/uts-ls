import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An abstract class that provides a description of how to convert a unit to and from the base unit of its dimension.
 */
export class UnitConverter extends ObjectiveC.NSObject{
    /**
     * For a given unit, returns the specified value of that unit in terms of the base unit of its dimension.
     * @paramLabel fromValue
     */
    baseUnitValue(fromValue: Swift.Double): Swift.Double;
    /**
     * For a given unit, returns the specified value of the base unit in terms of that unit.
     * @paramLabel fromBaseUnitValue
     */
    value(fromBaseUnitValue: Swift.Double): Swift.Double;
    constructor();
}