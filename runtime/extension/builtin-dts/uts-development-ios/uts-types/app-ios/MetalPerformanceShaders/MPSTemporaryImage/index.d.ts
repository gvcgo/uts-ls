import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A texture for use in convolutional neural networks that stores transient data to be used and discarded promptly.
 */
export class MPSTemporaryImage extends MetalPerformanceShaders.MPSImage{
    static defaultAllocator(): MetalPerformanceShaders.MPSImageAllocator;
    /**
     * Low-level interface for creating a temporary image using a texture descriptor.
     * @paramLabel commandBuffer
     * @paramLabel imageDescriptor
     */
    constructor(commandBuffer: Metal.MTLCommandBuffer, imageDescriptor: MetalPerformanceShaders.MPSImageDescriptor);
    /**
     * Low-level interface for creating a temporary image using a texture descriptor.
     * @paramLabel commandBuffer
     * @paramLabel textureDescriptor
     */
    constructor(commandBuffer: Metal.MTLCommandBuffer, textureDescriptor: Metal.MTLTextureDescriptor);
    /**
     * Low-level interface for creating a temporary image using a texture descriptor.
     * @paramLabel commandBuffer
     * @paramLabel textureDescriptor
     * @paramLabel featureChannels
     */
    constructor(commandBuffer: Metal.MTLCommandBuffer, textureDescriptor: Metal.MTLTextureDescriptor, featureChannels: Swift.Int);
    /**
     * A method that helps the framework decide which allocations to make ahead of time.
     * @paramLabel with
     * @paramLabel imageDescriptorList
     */
    static prefetchStorage(_with: Metal.MTLCommandBuffer, imageDescriptorList: MetalPerformanceShaders.MPSImageDescriptor[]): void;
    /**
     * The number of times a temporary image may be read by a CNN kernel before its contents become undefined.
     */
    readCount: Swift.Int
    /**
     * Low-level interface for creating a temporary image using a texture descriptor.
     * @paramLabel parentImage
     * @paramLabel sliceRange
     * @paramLabel featureChannels
     */
    constructor(parentImage: MetalPerformanceShaders.MPSImage, sliceRange: Foundation._NSRange, featureChannels: Swift.Int);
}