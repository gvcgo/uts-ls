import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A constant used to specialize the behavior of a shader.
 */
export class MTLFunctionConstant extends ObjectiveC.NSObject{
    /**
     * The name of the function constant.
     */
    name: Swift.String
    /**
     * The data type of the function constant.
     */
    type: Metal.MTLDataType
    /**
     * The index of the function constant.
     */
    index: Swift.Int
    /**
     * A Boolean value indicating whether the function constant must be provided to specialize the function.
     */
    required: Swift.Bool
    constructor();
}