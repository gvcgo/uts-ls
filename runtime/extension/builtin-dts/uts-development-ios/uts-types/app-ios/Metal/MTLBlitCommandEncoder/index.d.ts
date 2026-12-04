import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An encoder that encodes memory copying, filtering, and fill commands.
 */
export interface MTLBlitCommandEncoder<MTLBlitCommandEncoder> extends MTLCommandEncoder, NSObjectProtocol{
    /**
     * Encodes a command to copy image data from a slice of a source texture into a slice of a destination texture.
     * @paramLabel from
     * @paramLabel sourceSlice
     * @paramLabel sourceLevel
     * @paramLabel sourceOrigin
     * @paramLabel sourceSize
     * @paramLabel to
     * @paramLabel destinationSlice
     * @paramLabel destinationLevel
     * @paramLabel destinationOrigin
     */
    copy<MTLBlitCommandEncoder>(from: Metal.MTLTexture, sourceSlice: Swift.Int, sourceLevel: Swift.Int, sourceOrigin: Metal.MTLOrigin, sourceSize: Metal.MTLSize, to: Metal.MTLTexture, destinationSlice: Swift.Int, destinationLevel: Swift.Int, destinationOrigin: Metal.MTLOrigin): void;
    /**
     * Encodes a command to copy image data from a slice of a source texture into a slice of a destination texture.
     * @paramLabel from
     * @paramLabel sourceOffset
     * @paramLabel sourceBytesPerRow
     * @paramLabel sourceBytesPerImage
     * @paramLabel sourceSize
     * @paramLabel to
     * @paramLabel destinationSlice
     * @paramLabel destinationLevel
     * @paramLabel destinationOrigin
     */
    copy<MTLBlitCommandEncoder>(from: Metal.MTLBuffer, sourceOffset: Swift.Int, sourceBytesPerRow: Swift.Int, sourceBytesPerImage: Swift.Int, sourceSize: Metal.MTLSize, to: Metal.MTLTexture, destinationSlice: Swift.Int, destinationLevel: Swift.Int, destinationOrigin: Metal.MTLOrigin): void;
    /**
     * Encodes a command to copy image data from a slice of a source texture into a slice of a destination texture.
     * @paramLabel from
     * @paramLabel sourceOffset
     * @paramLabel sourceBytesPerRow
     * @paramLabel sourceBytesPerImage
     * @paramLabel sourceSize
     * @paramLabel to
     * @paramLabel destinationSlice
     * @paramLabel destinationLevel
     * @paramLabel destinationOrigin
     * @paramLabel options
     */
    copy<MTLBlitCommandEncoder>(from: Metal.MTLBuffer, sourceOffset: Swift.Int, sourceBytesPerRow: Swift.Int, sourceBytesPerImage: Swift.Int, sourceSize: Metal.MTLSize, to: Metal.MTLTexture, destinationSlice: Swift.Int, destinationLevel: Swift.Int, destinationOrigin: Metal.MTLOrigin, options: Metal.MTLBlitOption): void;
    /**
     * Encodes a command to copy image data from a slice of a source texture into a slice of a destination texture.
     * @paramLabel from
     * @paramLabel sourceSlice
     * @paramLabel sourceLevel
     * @paramLabel sourceOrigin
     * @paramLabel sourceSize
     * @paramLabel to
     * @paramLabel destinationOffset
     * @paramLabel destinationBytesPerRow
     * @paramLabel destinationBytesPerImage
     */
    copy<MTLBlitCommandEncoder>(from: Metal.MTLTexture, sourceSlice: Swift.Int, sourceLevel: Swift.Int, sourceOrigin: Metal.MTLOrigin, sourceSize: Metal.MTLSize, to: Metal.MTLBuffer, destinationOffset: Swift.Int, destinationBytesPerRow: Swift.Int, destinationBytesPerImage: Swift.Int): void;
    /**
     * Encodes a command to copy image data from a slice of a source texture into a slice of a destination texture.
     * @paramLabel from
     * @paramLabel sourceSlice
     * @paramLabel sourceLevel
     * @paramLabel sourceOrigin
     * @paramLabel sourceSize
     * @paramLabel to
     * @paramLabel destinationOffset
     * @paramLabel destinationBytesPerRow
     * @paramLabel destinationBytesPerImage
     * @paramLabel options
     */
    copy<MTLBlitCommandEncoder>(from: Metal.MTLTexture, sourceSlice: Swift.Int, sourceLevel: Swift.Int, sourceOrigin: Metal.MTLOrigin, sourceSize: Metal.MTLSize, to: Metal.MTLBuffer, destinationOffset: Swift.Int, destinationBytesPerRow: Swift.Int, destinationBytesPerImage: Swift.Int, options: Metal.MTLBlitOption): void;
    /**
     * Encodes a command to generate mipmaps for a texture from the base mipmap level up to the maximum level.
     * @paramLabel for
     */
    generateMipmaps<MTLBlitCommandEncoder>(_for: Metal.MTLTexture): void;
    /**
     * Encodes a command to copy image data from a slice of a source texture into a slice of a destination texture.
     * @paramLabel from
     * @paramLabel sourceSlice
     * @paramLabel sourceLevel
     * @paramLabel to
     * @paramLabel destinationSlice
     * @paramLabel destinationLevel
     * @paramLabel sliceCount
     * @paramLabel levelCount
     */
    copy<MTLBlitCommandEncoder>(from: Metal.MTLTexture, sourceSlice: Swift.Int, sourceLevel: Swift.Int, to: Metal.MTLTexture, destinationSlice: Swift.Int, destinationLevel: Swift.Int, sliceCount: Swift.Int, levelCount: Swift.Int): void;
    /**
     * Encodes a command to copy image data from a slice of a source texture into a slice of a destination texture.
     * @paramLabel from
     * @paramLabel to
     */
    copy<MTLBlitCommandEncoder>(from: Metal.MTLTexture, to: Metal.MTLTexture): void;
    /**
     * Encodes a command to copy image data from a slice of a source texture into a slice of a destination texture.
     * @paramLabel from
     * @paramLabel sourceOffset
     * @paramLabel to
     * @paramLabel destinationOffset
     * @paramLabel size
     */
    copy<MTLBlitCommandEncoder>(from: Metal.MTLBuffer, sourceOffset: Swift.Int, to: Metal.MTLBuffer, destinationOffset: Swift.Int, size: Swift.Int): void;
    /**
     * Updates the given fence to capture all GPU work enqueued by the command encoder up to this specific point.
     * @paramLabel _
     */
    updateFence<MTLBlitCommandEncoder>(param1: Metal.MTLFence): void;
    /**
     * Prevents further GPU commands from being enqueued by the command encoder until the given fence is reached.
     * @paramLabel _
     */
    waitForFence<MTLBlitCommandEncoder>(param1: Metal.MTLFence): void;
    /**
     * Retrieves information about texture access patterns from the GPU.
     * @paramLabel _
     * @paramLabel region
     * @paramLabel mipLevel
     * @paramLabel slice
     * @paramLabel resetCounters
     * @paramLabel countersBuffer
     * @paramLabel countersBufferOffset
     */
    getTextureAccessCounters<MTLBlitCommandEncoder>(param1: Metal.MTLTexture, region: Metal.MTLRegion, mipLevel: Swift.Int, slice: Swift.Int, resetCounters: Swift.Bool, countersBuffer: Metal.MTLBuffer, countersBufferOffset: Swift.Int): void;
    /**
     * Resets the GPU's texture access data.
     * @paramLabel _
     * @paramLabel region
     * @paramLabel mipLevel
     * @paramLabel slice
     */
    resetTextureAccessCounters<MTLBlitCommandEncoder>(param1: Metal.MTLTexture, region: Metal.MTLRegion, mipLevel: Swift.Int, slice: Swift.Int): void;
    /**
     * Encodes a command to optimize part of a texture for better performance when the GPU accesses it.
     * @paramLabel texture
     */
    optimizeContentsForGPUAccess<MTLBlitCommandEncoder>(texture: Metal.MTLTexture): void;
    /**
     * Encodes a command to optimize part of a texture for better performance when the GPU accesses it.
     * @paramLabel texture
     * @paramLabel slice
     * @paramLabel level
     */
    optimizeContentsForGPUAccess<MTLBlitCommandEncoder>(texture: Metal.MTLTexture, slice: Swift.Int, level: Swift.Int): void;
    /**
     * Encodes a command to optimize part of a texture for better performance when the CPU accesses it.
     * @paramLabel texture
     */
    optimizeContentsForCPUAccess<MTLBlitCommandEncoder>(texture: Metal.MTLTexture): void;
    /**
     * Encodes a command to optimize part of a texture for better performance when the CPU accesses it.
     * @paramLabel texture
     * @paramLabel slice
     * @paramLabel level
     */
    optimizeContentsForCPUAccess<MTLBlitCommandEncoder>(texture: Metal.MTLTexture, slice: Swift.Int, level: Swift.Int): void;
    /**
     * Encodes a command to sample hardware counters at this point in the blit pass and store the samples into a counter sample buffer.
     * @paramLabel sampleBuffer
     * @paramLabel sampleIndex
     * @paramLabel barrier
     */
    sampleCounters<MTLBlitCommandEncoder>(sampleBuffer: Metal.MTLCounterSampleBuffer, sampleIndex: Swift.Int, barrier: Swift.Bool): void;
    /**
     * Fills a buffer with a constant value in each byte.
     * @paramLabel buffer
     * @paramLabel range
     * @paramLabel value
     */
    fill<MTLBlitCommandEncoder>(buffer: Metal.MTLBuffer, range: Swift.Range<Swift.Int>, value: Swift.UInt8): void;
    /**
     * Encodes a command to reset a range of commands in an indirect command buffer.
     * @paramLabel _
     * @paramLabel range
     */
    resetCommandsInBuffer<MTLBlitCommandEncoder>(param1: Metal.MTLIndirectCommandBuffer, range: Swift.Range<Swift.Int>): void;
    /**
     * Encodes a command to copy commands from an indirect command buffer into another indirect command buffer.
     * @paramLabel _
     * @paramLabel sourceRange
     * @paramLabel destination
     * @paramLabel destinationIndex
     */
    copyIndirectCommandBuffer<MTLBlitCommandEncoder>(param1: Metal.MTLIndirectCommandBuffer, sourceRange: Swift.Range<Swift.Int>, destination: Metal.MTLIndirectCommandBuffer, destinationIndex: Swift.Int): void;
    /**
     * Encodes a command to optimize a range in the indirect command buffer to improve performance.
     * @paramLabel _
     * @paramLabel range
     */
    optimizeIndirectCommandBuffer<MTLBlitCommandEncoder>(param1: Metal.MTLIndirectCommandBuffer, range: Swift.Range<Swift.Int>): void;
    /**
     * Resolves the data stored in a set of samples and copies it into a buffer.
     * @paramLabel _
     * @paramLabel range
     * @paramLabel destinationBuffer
     * @paramLabel destinationOffset
     */
    resolveCounters<MTLBlitCommandEncoder>(param1: Metal.MTLCounterSampleBuffer, range: Swift.Range<Swift.Int>, destinationBuffer: Metal.MTLBuffer, destinationOffset: Swift.Int): void;
}