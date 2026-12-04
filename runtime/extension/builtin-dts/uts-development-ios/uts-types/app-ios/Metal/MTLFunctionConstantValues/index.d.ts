import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A set of constant values used to specialize a graphics or compute function.
 */
export class MTLFunctionConstantValues extends ObjectiveC.NSObject{
    /**
     * Sets a value for a function constant with a specific name.
     * @paramLabel _
     * @paramLabel type
     * @paramLabel index
     */
    setConstantValue(param1: Swift.UnsafeRawPointer, type: Metal.MTLDataType, index: Swift.Int): void;
    /**
     * Sets a value for a function constant with a specific name.
     * @paramLabel _
     * @paramLabel type
     * @paramLabel withName
     */
    setConstantValue(param1: Swift.UnsafeRawPointer, type: Metal.MTLDataType, withName: Swift.String): void;
    /**
     * Deletes all previously set constant values.
     */
    reset(): void;
    constructor();
    /**
     * Sets values for a group of function constants within a specific index range.
     * @paramLabel _
     * @paramLabel type
     * @paramLabel range
     */
    setConstantValues(param1: Swift.UnsafeRawPointer, type: Metal.MTLDataType, range: Swift.Range<Swift.Int>): void;
}