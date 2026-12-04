import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object that describes an attribute defined in the stage-in argument for a shader.
 */
export class MTLAttribute extends ObjectiveC.NSObject{
    /**
     * The name of the attribute.
     */
    name: Swift.String
    /**
     * The index of the attribute, as declared in Metal shader source code.
     */
    attributeIndex: Swift.Int
    /**
     * The data type for the attribute, as declared in Metal shader source code.
     */
    attributeType: Metal.MTLDataType
    /**
     * A Boolean value that indicates whether the attribute is active.
     */
    isActive: Swift.Bool
    /**
     * A Boolean value that indicates whether the attribute represents tessellation patch data.
     */
    isPatchData: Swift.Bool
    /**
     * A Boolean value that indicates whether the attribute represents control point data.
     */
    isPatchControlPointData: Swift.Bool
    constructor();
}