import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A texture that may have more than four channels for use in convolutional neural networks.
 */
export class MPSImage extends ObjectiveC.NSObject{
    static defaultAllocator(): MetalPerformanceShaders.MPSImageAllocator;
    /**
     * The device on which the image will be used.
     */
    device: Metal.MTLDevice
    /**
     * The formal width of the image, in pixels.
     */
    width: Swift.Int
    /**
     * The formal height of the image, in pixels.
     */
    height: Swift.Int
    /**
     * The number of feature channels per pixel.
     */
    featureChannels: Swift.Int
    /**
     * The number of images for batch processing.
     */
    numberOfImages: Swift.Int
    /**
     * The type of the underlying texture, typically 
 or 
.
     */
    textureType: Metal.MTLTextureType
    /**
     * The pixel format of the underlying texture.
     */
    pixelFormat: Metal.MTLPixelFormat
    /**
     * The number of bits of numeric precision available for each feature channel.
     */
    precision: Swift.Int
    /**
     * The intended usage of the underlying texture.
     */
    usage: Metal.MTLTextureUsage
    featureChannelFormat: MetalPerformanceShaders.MPSImageFeatureChannelFormat
    /**
     * The number of bytes from the first byte of one pixel to the first byte of the next pixel, in storage order. (Includes padding.)
     */
    pixelSize: Swift.Int
    /**
     * The underlying texture.
     */
    texture: Metal.MTLTexture
    /**
     * A string to help identify this object.
     */
    label: Swift.String
    parent: MetalPerformanceShaders.MPSImage
    /**
     * Initializes an image from a texture. The user-allocated texture has been created for a specific number of feature channels and number of images.
     * @paramLabel device
     * @paramLabel imageDescriptor
     */
    constructor(device: Metal.MTLDevice, imageDescriptor: MetalPerformanceShaders.MPSImageDescriptor);
    /**
     * Initializes an image from a texture. The user-allocated texture has been created for a specific number of feature channels and number of images.
     * @paramLabel parentImage
     * @paramLabel sliceRange
     * @paramLabel featureChannels
     */
    constructor(parentImage: MetalPerformanceShaders.MPSImage, sliceRange: Foundation._NSRange, featureChannels: Swift.Int);
    /**
     * Initializes an image from a texture. The user-allocated texture has been created for a specific number of feature channels and number of images.
     * @paramLabel texture
     * @paramLabel featureChannels
     */
    constructor(texture: Metal.MTLTexture, featureChannels: Swift.Int);
    /**
     * @paramLabel withSubRange
     */
    batchRepresentation(withSubRange: Foundation._NSRange): MetalPerformanceShaders.MPSImage[];
    batchRepresentation(): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel withFeatureChannelRange
     */
    subImage(withFeatureChannelRange: Foundation._NSRange): MetalPerformanceShaders.MPSImage;
    resourceSize(): Swift.Int;
    /**
     * Set (or query) the purgeable state of the image’s underlying texture.
     * @paramLabel _
     */
    setPurgeableState(param1: MetalPerformanceShaders.MPSPurgeableState): MetalPerformanceShaders.MPSPurgeableState;
    /**
     * @paramLabel _
     * @paramLabel dataLayout
     * @paramLabel bytesPerRow
     * @paramLabel region
     * @paramLabel featureChannelInfo
     * @paramLabel imageIndex
     */
    readBytes(param1: Swift.UnsafeMutableRawPointer, dataLayout: MetalPerformanceShaders.MPSDataLayout, bytesPerRow: Swift.Int, region: Metal.MTLRegion, featureChannelInfo: MetalPerformanceShaders.MPSImageReadWriteParams, imageIndex: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel dataLayout
     * @paramLabel bytesPerRow
     * @paramLabel region
     * @paramLabel featureChannelInfo
     * @paramLabel imageIndex
     */
    writeBytes(param1: Swift.UnsafeRawPointer, dataLayout: MetalPerformanceShaders.MPSDataLayout, bytesPerRow: Swift.Int, region: Metal.MTLRegion, featureChannelInfo: MetalPerformanceShaders.MPSImageReadWriteParams, imageIndex: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel dataLayout
     * @paramLabel bytesPerColumn
     * @paramLabel bytesPerRow
     * @paramLabel bytesPerImage
     * @paramLabel region
     * @paramLabel featureChannelInfo
     * @paramLabel imageIndex
     */
    writeBytes(param1: Swift.UnsafeRawPointer, dataLayout: MetalPerformanceShaders.MPSDataLayout, bytesPerColumn: Swift.Int, bytesPerRow: Swift.Int, bytesPerImage: Swift.Int, region: Metal.MTLRegion, featureChannelInfo: MetalPerformanceShaders.MPSImageReadWriteParams, imageIndex: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel dataLayout
     * @paramLabel bytesPerRow
     * @paramLabel bytesPerImage
     * @paramLabel region
     * @paramLabel featureChannelInfo
     * @paramLabel imageIndex
     */
    readBytes(param1: Swift.UnsafeMutableRawPointer, dataLayout: MetalPerformanceShaders.MPSDataLayout, bytesPerRow: Swift.Int, bytesPerImage: Swift.Int, region: Metal.MTLRegion, featureChannelInfo: MetalPerformanceShaders.MPSImageReadWriteParams, imageIndex: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel dataLayout
     * @paramLabel bytesPerRow
     * @paramLabel bytesPerImage
     * @paramLabel region
     * @paramLabel featureChannelInfo
     * @paramLabel imageIndex
     */
    writeBytes(param1: Swift.UnsafeRawPointer, dataLayout: MetalPerformanceShaders.MPSDataLayout, bytesPerRow: Swift.Int, bytesPerImage: Swift.Int, region: Metal.MTLRegion, featureChannelInfo: MetalPerformanceShaders.MPSImageReadWriteParams, imageIndex: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel dataLayout
     * @paramLabel imageIndex
     */
    readBytes(param1: Swift.UnsafeMutableRawPointer, dataLayout: MetalPerformanceShaders.MPSDataLayout, imageIndex: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel dataLayout
     * @paramLabel imageIndex
     */
    writeBytes(param1: Swift.UnsafeRawPointer, dataLayout: MetalPerformanceShaders.MPSDataLayout, imageIndex: Swift.Int): void;
    /**
     * @paramLabel on
     */
    synchronize(on: Metal.MTLCommandBuffer): void;
}