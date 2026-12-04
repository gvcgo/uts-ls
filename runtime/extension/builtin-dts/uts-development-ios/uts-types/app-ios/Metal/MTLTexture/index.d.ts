import * as IOSurface from 'IOSurface';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A resource that holds formatted image data.
 */
export interface MTLTexture<MTLTexture> extends MTLResource, NSObjectProtocol{
    /**
     * The resource that owns the storage for this texture.
     */
    rootResource: Metal.MTLResource
    /**
     * The parent texture that the texture was created from, if any.
     */
    parent: Metal.MTLTexture
    /**
     * The base level of the parent texture that the texture was created from, if any.
     */
    parentRelativeLevel: Swift.Int
    /**
     * The base slice of the parent texture that the texture was created from, if any.
     */
    parentRelativeSlice: Swift.Int
    /**
     * The source buffer that the texture was created from, if any.
     */
    buffer: Metal.MTLBuffer
    /**
     * The offset in the source buffer where the texture's data comes from.
     */
    bufferOffset: Swift.Int
    /**
     * The number of bytes in each row of the texture’s source buffer, if applicable.
     */
    bufferBytesPerRow: Swift.Int
    /**
     * A reference to the 
 the texture was created from, if any.
     */
    iosurface: IOSurface.IOSurfaceRef
    /**
     * The plane of the 
 to reference if any.
     */
    iosurfacePlane: Swift.Int
    /**
     * The dimension and arrangement of the texture image data.
     */
    textureType: Metal.MTLTextureType
    /**
     * The format of pixels in the texture.
     */
    pixelFormat: Metal.MTLPixelFormat
    /**
     * The width of the texture image for the base level mipmap, in pixels.
     */
    width: Swift.Int
    /**
     * The height of the texture image for the base level mipmap, in pixels.
     */
    height: Swift.Int
    /**
     * The depth of the texture image for the base level mipmap, in pixels.
     */
    depth: Swift.Int
    /**
     * The number of mipmap levels in the texture.
     */
    mipmapLevelCount: Swift.Int
    /**
     * The number of samples in each pixel.
     */
    sampleCount: Swift.Int
    /**
     * The number of slices in the texture array.
     */
    arrayLength: Swift.Int
    /**
     * Options that determine how you can use the texture.
     */
    usage: Metal.MTLTextureUsage
    /**
     * A Boolean indicating whether this texture can be shared with other processes.
     */
    isShareable: Swift.Bool
    /**
     * A Boolean value that indicates whether the texture can only be used as a render target. 
     */
    isFramebufferOnly: Swift.Bool
    /**
     * The index of the first mipmap in the tail.
     */
    firstMipmapInTail: Swift.Int
    /**
     * The size of the sparse texture tail, in bytes.
     */
    tailSizeInBytes: Swift.Int
    /**
     * A Boolean value that indicates whether this is a sparse texture.
     */
    isSparse: Swift.Bool
    /**
     * A Boolean value indicating whether the GPU is allowed to adjust the contents of the texture to improve GPU performance.
     */
    allowGPUOptimizedContents: Swift.Bool
    compressionType: Metal.MTLTextureCompressionType
    gpuResourceID: Metal.MTLResourceID
    /**
     * Copies pixel data from the first slice of the texture to a buffer in system memory.
     * @paramLabel _
     * @paramLabel bytesPerRow
     * @paramLabel bytesPerImage
     * @paramLabel from
     * @paramLabel mipmapLevel
     * @paramLabel slice
     */
    getBytes<MTLTexture>(param1: Swift.UnsafeMutableRawPointer, bytesPerRow: Swift.Int, bytesPerImage: Swift.Int, from: Metal.MTLRegion, mipmapLevel: Swift.Int, slice: Swift.Int): void;
    /**
     * Copies a block of pixels into a section of texture slice 0.
     * @paramLabel region
     * @paramLabel mipmapLevel
     * @paramLabel slice
     * @paramLabel withBytes
     * @paramLabel bytesPerRow
     * @paramLabel bytesPerImage
     */
    replace<MTLTexture>(region: Metal.MTLRegion, mipmapLevel: Swift.Int, slice: Swift.Int, withBytes: Swift.UnsafeRawPointer, bytesPerRow: Swift.Int, bytesPerImage: Swift.Int): void;
    /**
     * Copies pixel data from the first slice of the texture to a buffer in system memory.
     * @paramLabel _
     * @paramLabel bytesPerRow
     * @paramLabel from
     * @paramLabel mipmapLevel
     */
    getBytes<MTLTexture>(param1: Swift.UnsafeMutableRawPointer, bytesPerRow: Swift.Int, from: Metal.MTLRegion, mipmapLevel: Swift.Int): void;
    /**
     * Copies a block of pixels into a section of texture slice 0.
     * @paramLabel region
     * @paramLabel mipmapLevel
     * @paramLabel withBytes
     * @paramLabel bytesPerRow
     */
    replace<MTLTexture>(region: Metal.MTLRegion, mipmapLevel: Swift.Int, withBytes: Swift.UnsafeRawPointer, bytesPerRow: Swift.Int): void;
    /**
     * Creates a new view of the texture, reinterpreting a subset of its data using a different type, pixel format, and swizzle pattern.
     * @paramLabel pixelFormat
     */
    makeTextureView<MTLTexture>(pixelFormat: Metal.MTLPixelFormat): Metal.MTLTexture;
    /**
     * Creates a new texture handle from a shareable texture.
     */
    makeSharedTextureHandle<MTLTexture>(): Metal.MTLSharedTextureHandle;
    /**
     * The pattern that the GPU applies to pixels when you read or sample pixels from the texture.
     */
    swizzle: Metal.MTLTextureSwizzleChannels
    /**
     * Creates a new view of the texture, reinterpreting a subset of its data using a different type, pixel format, and swizzle pattern.
     * @paramLabel pixelFormat
     * @paramLabel textureType
     * @paramLabel levels
     * @paramLabel slices
     */
    makeTextureView<MTLTexture>(pixelFormat: Metal.MTLPixelFormat, textureType: Metal.MTLTextureType, levels: Swift.Range<Swift.Int>, slices: Swift.Range<Swift.Int>): Metal.MTLTexture;
    /**
     * Creates a new view of the texture, reinterpreting a subset of its data using a different type, pixel format, and swizzle pattern.
     * @paramLabel pixelFormat
     * @paramLabel textureType
     * @paramLabel levels
     * @paramLabel slices
     * @paramLabel swizzle
     */
    makeTextureView<MTLTexture>(pixelFormat: Metal.MTLPixelFormat, textureType: Metal.MTLTextureType, levels: Swift.Range<Swift.Int>, slices: Swift.Range<Swift.Int>, swizzle: Metal.MTLTextureSwizzleChannels): Metal.MTLTexture;
}