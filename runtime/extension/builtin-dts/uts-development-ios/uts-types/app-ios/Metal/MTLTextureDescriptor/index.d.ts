import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that you use to configure new Metal texture objects.
 */
export class MTLTextureDescriptor extends ObjectiveC.NSObject{
    /**
     * Creates a texture descriptor object for a 2D texture.
     * @paramLabel pixelFormat
     * @paramLabel width
     * @paramLabel height
     * @paramLabel mipmapped
     */
    static texture2DDescriptor(pixelFormat: Metal.MTLPixelFormat, width: Swift.Int, height: Swift.Int, mipmapped: Swift.Bool): Metal.MTLTextureDescriptor;
    /**
     * Creates a texture descriptor object for a cube texture.
     * @paramLabel pixelFormat
     * @paramLabel size
     * @paramLabel mipmapped
     */
    static textureCubeDescriptor(pixelFormat: Metal.MTLPixelFormat, size: Swift.Int, mipmapped: Swift.Bool): Metal.MTLTextureDescriptor;
    /**
     * Creates a texture descriptor object for a texture buffer.
     * @paramLabel with
     * @paramLabel width
     * @paramLabel resourceOptions
     * @paramLabel usage
     */
    static textureBufferDescriptor(_with: Metal.MTLPixelFormat, width: Swift.Int, resourceOptions: Metal.MTLResourceOptions, usage: Metal.MTLTextureUsage): Metal.MTLTextureDescriptor;
    /**
     * The dimension and arrangement of texture image data.
     */
    textureType: Metal.MTLTextureType
    /**
     * The size and bit layout of all pixels in the texture.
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
     * The number of mipmap levels for this texture.
     */
    mipmapLevelCount: Swift.Int
    /**
     * The number of samples in each fragment. 
     */
    sampleCount: Swift.Int
    /**
     * The number of array elements for this texture. 
     */
    arrayLength: Swift.Int
    /**
     * The behavior of a new memory allocation.
     */
    resourceOptions: Metal.MTLResourceOptions
    /**
     * The CPU cache mode used for the CPU mapping of the texture.
     */
    cpuCacheMode: Metal.MTLCPUCacheMode
    /**
     * The location and access permissions of the texture.
     */
    storageMode: Metal.MTLStorageMode
    /**
     * The texture's hazard tracking mode.
     */
    hazardTrackingMode: Metal.MTLHazardTrackingMode
    /**
     * Options that determine how you can use the texture.
     */
    usage: Metal.MTLTextureUsage
    /**
     * A Boolean value indicating whether the GPU is allowed to adjust the texture's contents to improve GPU performance.
     */
    allowGPUOptimizedContents: Swift.Bool
    compressionType: Metal.MTLTextureCompressionType
    /**
     * The pattern you want the GPU to apply to pixels when you read or sample pixels from the texture.
     */
    swizzle: Metal.MTLTextureSwizzleChannels
    constructor();
}