import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * Information about the arguments of a graphics function.
 */
export class MTLRenderPipelineReflection extends ObjectiveC.NSObject{
    vertexBindings: Metal.MTLBinding[]
    fragmentBindings: Metal.MTLBinding[]
    tileBindings: Metal.MTLBinding[]
    objectBindings: Metal.MTLBinding[]
    meshBindings: Metal.MTLBinding[]
    /**
     * An array of objects that describe the arguments of a vertex function.
     */
    vertexArguments: Metal.MTLArgument[]
    /**
     * An array of objects that describe the arguments of a fragment function.
     */
    fragmentArguments: Metal.MTLArgument[]
    /**
     * An array of objects that describe the arguments of a tile shading function.
     */
    tileArguments: Metal.MTLArgument[]
    constructor();
}