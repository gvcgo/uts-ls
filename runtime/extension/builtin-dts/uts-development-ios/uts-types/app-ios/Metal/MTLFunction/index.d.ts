import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object that represents a public shader function in a Metal library.
 */
export interface MTLFunction<MTLFunction> extends NSObjectProtocol{
    /**
     * A string that identifies the shader function.
     */
    label: Swift.String
    /**
     * The device object that created the shader function.
     */
    device: Metal.MTLDevice
    /**
     * The shader function’s type.
     */
    functionType: Metal.MTLFunctionType
    /**
     * The tessellation patch type of a post-tessellation vertex function.
     */
    patchType: Metal.MTLPatchType
    /**
     * The number of patch control points in the post-tessellation vertex function.
     */
    patchControlPointCount: Swift.Int
    /**
     * An array that describes the vertex input attributes to a vertex function.
     */
    vertexAttributes: Metal.MTLVertexAttribute[]
    /**
     * An array that describes the input attributes to the function. 
     */
    stageInputAttributes: Metal.MTLAttribute[]
    /**
     * The function’s name.
     */
    name: Swift.String
    /**
     * A dictionary of function constants for a specialized function. 
     */
    functionConstantsDictionary: 
    /**
     * Creates an argument encoder and returns reflection information for an argument buffer that’s one of this function's arguments
     * @paramLabel bufferIndex
     */
    makeArgumentEncoder<MTLFunction>(bufferIndex: Swift.Int): Metal.MTLArgumentEncoder;
    /**
     * Creates an argument encoder and returns reflection information for an argument buffer that’s one of this function's arguments
     * @paramLabel bufferIndex
     * @paramLabel reflection
     */
    makeArgumentEncoder<MTLFunction>(bufferIndex: Swift.Int, reflection: Swift.AutoreleasingUnsafeMutablePointer): Metal.MTLArgumentEncoder;
    /**
     * The options that Metal used to compile this function.
     */
    options: Metal.MTLFunctionOptions
}