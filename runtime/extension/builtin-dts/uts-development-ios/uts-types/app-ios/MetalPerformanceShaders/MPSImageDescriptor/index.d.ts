import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A description of the attributes used to create an 
.
 */
export class MPSImageDescriptor extends ObjectiveC.NSObject{
    /**
     * The width of the image.
     */
    width: Swift.Int
    /**
     * The height of the image.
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
     * The pixel format for the underlying texture.
     */
    pixelFormat: Metal.MTLPixelFormat
    /**
     * The storage format to use for each channel in the image.
     */
    channelFormat: MetalPerformanceShaders.MPSImageFeatureChannelFormat
    /**
     * The CPU cache mode of the underlying texture.
     */
    cpuCacheMode: Metal.MTLCPUCacheMode
    /**
     * The storage mode of underlying texture. 
     */
    storageMode: Metal.MTLStorageMode
    /**
     * Options to specify the intended usage of the underlying texture.
     */
    usage: Metal.MTLTextureUsage
    /**
     * Creates an image descriptor for an image container with options to set texture usage and batch size (number of images).
     * @paramLabel channelFormat
     * @paramLabel width
     * @paramLabel height
     * @paramLabel featureChannels
     */
    constructor(channelFormat: MetalPerformanceShaders.MPSImageFeatureChannelFormat, width: Swift.Int, height: Swift.Int, featureChannels: Swift.Int);
    /**
     * Creates an image descriptor for an image container with options to set texture usage and batch size (number of images).
     * @paramLabel channelFormat
     * @paramLabel width
     * @paramLabel height
     * @paramLabel featureChannels
     * @paramLabel numberOfImages
     * @paramLabel usage
     */
    constructor(channelFormat: MetalPerformanceShaders.MPSImageFeatureChannelFormat, width: Swift.Int, height: Swift.Int, featureChannels: Swift.Int, numberOfImages: Swift.Int, usage: Metal.MTLTextureUsage);
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): MPSImageDescriptor;
    /**
     * Creates an image descriptor for an image container with options to set texture usage and batch size (number of images).
     */
    constructor();
}