import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An encoder that encodes commands that modify resource configurations.
 */
export interface MTLResourceStateCommandEncoder<MTLResourceStateCommandEncoder> extends MTLCommandEncoder, NSObjectProtocol{
    /**
     * Encodes a command to update memory mappings for multiple regions inside a texture.
     * @paramLabel _
     * @paramLabel mode
     * @paramLabel regions
     * @paramLabel mipLevels
     * @paramLabel slices
     * @paramLabel numRegions
     */
    updateTextureMappings<MTLResourceStateCommandEncoder>(param1: Metal.MTLTexture, mode: Metal.MTLSparseTextureMappingMode, regions: Swift.UnsafePointer<Metal.MTLRegion>, mipLevels: Swift.UnsafePointer<Swift.Int>, slices: Swift.UnsafePointer<Swift.Int>, numRegions: Swift.Int): void;
    /**
     * Encodes a command to update a texture's memory mappings, specifying the parameters indirectly.
     * @paramLabel _
     * @paramLabel mode
     * @paramLabel region
     * @paramLabel mipLevel
     * @paramLabel slice
     */
    updateTextureMapping<MTLResourceStateCommandEncoder>(param1: Metal.MTLTexture, mode: Metal.MTLSparseTextureMappingMode, region: Metal.MTLRegion, mipLevel: Swift.Int, slice: Swift.Int): void;
    /**
     * Encodes a command to update a texture's memory mappings, specifying the parameters indirectly.
     * @paramLabel _
     * @paramLabel mode
     * @paramLabel indirectBuffer
     * @paramLabel indirectBufferOffset
     */
    updateTextureMapping<MTLResourceStateCommandEncoder>(param1: Metal.MTLTexture, mode: Metal.MTLSparseTextureMappingMode, indirectBuffer: Metal.MTLBuffer, indirectBufferOffset: Swift.Int): void;
    /**
     * Updates the given fence to capture all GPU work that the command encoder has enqueued up to this  point.
     * @paramLabel _
     */
    update<MTLResourceStateCommandEncoder>(param1: Metal.MTLFence): void;
    /**
     * Prevents the command encoder from enqueuing further GPU commands until the given fence is reached.
     * @paramLabel for
     */
    wait<MTLResourceStateCommandEncoder>(_for: Metal.MTLFence): void;
    /**
     * @paramLabel sourceTexture
     * @paramLabel sourceSlice
     * @paramLabel sourceLevel
     * @paramLabel sourceOrigin
     * @paramLabel sourceSize
     * @paramLabel destinationTexture
     * @paramLabel destinationSlice
     * @paramLabel destinationLevel
     * @paramLabel destinationOrigin
     */
    moveTextureMappings<MTLResourceStateCommandEncoder>(sourceTexture: Metal.MTLTexture, sourceSlice: Swift.Int, sourceLevel: Swift.Int, sourceOrigin: Metal.MTLOrigin, sourceSize: Metal.MTLSize, destinationTexture: Metal.MTLTexture, destinationSlice: Swift.Int, destinationLevel: Swift.Int, destinationOrigin: Metal.MTLOrigin): void;
}