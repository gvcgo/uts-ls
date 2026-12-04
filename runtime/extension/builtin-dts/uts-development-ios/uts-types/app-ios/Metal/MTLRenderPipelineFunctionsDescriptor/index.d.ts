import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * A collection of functions for updating a render pipeline.
 */
export class MTLRenderPipelineFunctionsDescriptor extends ObjectiveC.NSObject{
    /**
     * The vertex functions to add to the render pipeline.
     */
    vertexAdditionalBinaryFunctions: Metal.MTLFunction[]
    /**
     * The fragment functions to add to the render pipeline.
     */
    fragmentAdditionalBinaryFunctions: Metal.MTLFunction[]
    /**
     * The tile functions to add to the render pipeline.
     */
    tileAdditionalBinaryFunctions: Metal.MTLFunction[]
    constructor();
}