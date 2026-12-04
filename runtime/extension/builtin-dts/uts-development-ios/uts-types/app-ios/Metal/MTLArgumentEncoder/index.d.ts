import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object used to encode data into an argument buffer.
 */
export interface MTLArgumentEncoder<MTLArgumentEncoder> extends NSObjectProtocol{
    /**
     * The device object that created the argument encoder.
     */
    device: Metal.MTLDevice
    /**
     * A string that identifies the argument buffer.
     */
    label: Swift.String
    /**
     * The number of bytes required to store the encoded resources of an argument buffer.
     */
    encodedLength: Swift.Int
    /**
     * The alignment, in bytes, required for storing the encoded resources of an argument buffer.
     */
    alignment: Swift.Int
    /**
     * Specifies an array element within a buffer where the encoder writes argument data.
     * @paramLabel _
     * @paramLabel offset
     */
    setArgumentBuffer<MTLArgumentEncoder>(param1: Metal.MTLBuffer, offset: Swift.Int): void;
    /**
     * Specifies an array element within a buffer where the encoder writes argument data.
     * @paramLabel _
     * @paramLabel startOffset
     * @paramLabel arrayElement
     */
    setArgumentBuffer<MTLArgumentEncoder>(param1: Metal.MTLBuffer, startOffset: Swift.Int, arrayElement: Swift.Int): void;
    /**
     * Encodes a reference to a buffer into the argument buffer.
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel index
     */
    setBuffer<MTLArgumentEncoder>(param1: Metal.MTLBuffer, offset: Swift.Int, index: Swift.Int): void;
    /**
     * Encodes a reference to a texture into the argument buffer.
     * @paramLabel _
     * @paramLabel index
     */
    setTexture<MTLArgumentEncoder>(param1: Metal.MTLTexture, index: Swift.Int): void;
    /**
     * Encodes a sampler into the argument buffer.
     * @paramLabel _
     * @paramLabel index
     */
    setSamplerState<MTLArgumentEncoder>(param1: Metal.MTLSamplerState, index: Swift.Int): void;
    /**
     * Returns a pointer for an inlined constant data argument in the argument buffer.
     * @paramLabel at
     */
    constantData<MTLArgumentEncoder>(at: Swift.Int): Swift.UnsafeMutableRawPointer;
    /**
     * Encodes a reference to a render pipeline state into the argument buffer.
     * @paramLabel _
     * @paramLabel index
     */
    setRenderPipelineState<MTLArgumentEncoder>(param1: Metal.MTLRenderPipelineState, index: Swift.Int): void;
    /**
     * Encodes a reference to a compute pipeline state into the argument buffer.
     * @paramLabel _
     * @paramLabel index
     */
    setComputePipelineState<MTLArgumentEncoder>(param1: Metal.MTLComputePipelineState, index: Swift.Int): void;
    /**
     * Encodes a reference to an indirect command buffer into the argument buffer.
     * @paramLabel _
     * @paramLabel index
     */
    setIndirectCommandBuffer<MTLArgumentEncoder>(param1: Metal.MTLIndirectCommandBuffer, index: Swift.Int): void;
    /**
     * Encodes a reference to an acceleration structure into the argument buffer.
     * @paramLabel _
     * @paramLabel index
     */
    setAccelerationStructure<MTLArgumentEncoder>(param1: Metal.MTLAccelerationStructure, index: Swift.Int): void;
    /**
     * Creates a new argument encoder for a nested argument buffer.
     * @paramLabel atIndex
     */
    makeArgumentEncoderForBuffer<MTLArgumentEncoder>(atIndex: Swift.Int): Metal.MTLArgumentEncoder;
    /**
     * Encodes a reference to a function table into the argument buffer.
     * @paramLabel _
     * @paramLabel index
     */
    setVisibleFunctionTable<MTLArgumentEncoder>(param1: Metal.MTLVisibleFunctionTable, index: Swift.Int): void;
    /**
     * Encodes a reference to a ray-tracing intersection function table into the argument buffer.
     * @paramLabel _
     * @paramLabel index
     */
    setIntersectionFunctionTable<MTLArgumentEncoder>(param1: Metal.MTLIntersectionFunctionTable, index: Swift.Int): void;
    /**
     * Encodes references to an array of buffers into the argument buffer.
     * @paramLabel _
     * @paramLabel offsets
     * @paramLabel range
     */
    setBuffers<MTLArgumentEncoder>(param1: Metal.MTLBuffer[], offsets: Swift.Int[], range: Swift.Range<Swift.Int>): void;
    /**
     * Encodes references to an array of textures into the argument buffer.
     * @paramLabel _
     * @paramLabel range
     */
    setTextures<MTLArgumentEncoder>(param1: Metal.MTLTexture[], range: Swift.Range<Swift.Int>): void;
    /**
     * Encodes an array of samplers into the argument buffer.
     * @paramLabel _
     * @paramLabel range
     */
    setSamplerStates<MTLArgumentEncoder>(param1: Metal.MTLSamplerState[], range: Swift.Range<Swift.Int>): void;
    /**
     * Encodes references to an array of render pipeline states into the argument buffer.
     * @paramLabel _
     * @paramLabel range
     */
    setRenderPipelineStates<MTLArgumentEncoder>(param1: Metal.MTLRenderPipelineState[], range: Swift.Range<Swift.Int>): void;
    /**
     * Encodes a reference to a compute pipeline state into the argument buffer.
     * @paramLabel _
     * @paramLabel at
     */
    setComputePipelineState<MTLArgumentEncoder>(param1: Metal.MTLComputePipelineState, at: Swift.Int): void;
    /**
     * Encodes references to an array of compute pipeline states into the argument buffer.
     * @paramLabel _
     * @paramLabel with
     */
    setComputePipelineStates<MTLArgumentEncoder>(param1: Swift.UnsafePointer, _with: Foundation._NSRange): void;
    /**
     * Encodes references to an array of compute pipeline states into the argument buffer.
     * @paramLabel _
     * @paramLabel range
     */
    setComputePipelineStates<MTLArgumentEncoder>(param1: Metal.MTLComputePipelineState[], range: Swift.Range<Swift.Int>): void;
    /**
     * Encodes an array of indirect command buffers into the argument buffer.
     * @paramLabel _
     * @paramLabel range
     */
    setIndirectCommandBuffers<MTLArgumentEncoder>(param1: Metal.MTLIndirectCommandBuffer[], range: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel range
     */
    setVisibleFunctionTables<MTLArgumentEncoder>(param1: Metal.MTLVisibleFunctionTable[], range: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel range
     */
    setIntersectionFunctionTables<MTLArgumentEncoder>(param1: Metal.MTLIntersectionFunctionTable[], range: Swift.Range<Swift.Int>): void;
}