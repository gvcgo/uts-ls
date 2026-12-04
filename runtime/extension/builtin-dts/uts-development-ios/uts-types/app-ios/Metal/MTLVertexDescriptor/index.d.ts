import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * An object that describes how to organize and map data to a vertex function.
 */
export class MTLVertexDescriptor extends ObjectiveC.NSObject{
    /**
     * An array of state data that describes how data are fetched by a vertex shader function when rendering primitives.
     */
    layouts: Metal.MTLVertexBufferLayoutDescriptorArray
    /**
     * An array of state data that describes how vertex attribute data is stored in memory and is mapped to arguments for a vertex shader function.
     */
    attributes: Metal.MTLVertexAttributeDescriptorArray
    /**
     * Resets the default state for the vertex descriptor.
     */
    reset(): void;
    constructor();
}