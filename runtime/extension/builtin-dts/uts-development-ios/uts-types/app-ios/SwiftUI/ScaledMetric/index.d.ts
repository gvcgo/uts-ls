import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A dynamic property that scales a numeric value.
 */
export class ScaledMetric<Value>{
    /**
     * Creates the scaled metric with an unscaled value and a text style to
 
scale relative to.
     * @paramLabel wrappedValue
     * @paramLabel relativeTo
     */
    constructor<Value>(wrappedValue: Value, relativeTo: SwiftUI.Font.TextStyle);
    /**
     * Creates the scaled metric with an unscaled value and a text style to
 
scale relative to.
     * @paramLabel wrappedValue
     */
    constructor<Value>(wrappedValue: Value);
    /**
     * The value scaled based on the current environment.
     */
    wrappedValue: Value
}