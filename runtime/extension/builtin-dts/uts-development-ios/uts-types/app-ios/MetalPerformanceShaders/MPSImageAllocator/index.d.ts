import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export interface MPSImageAllocator<MPSImageAllocator> extends NSSecureCoding, NSCoding, NSObjectProtocol{
    /**
     * @paramLabel for
     * @paramLabel imageDescriptor
     * @paramLabel kernel
     */
    image<MPSImageAllocator>(_for: Metal.MTLCommandBuffer, imageDescriptor: MetalPerformanceShaders.MPSImageDescriptor, kernel: MetalPerformanceShaders.MPSKernel): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel for
     * @paramLabel imageDescriptor
     * @paramLabel kernel
     * @paramLabel count
     */
    imageBatch<MPSImageAllocator>(_for: Metal.MTLCommandBuffer, imageDescriptor: MetalPerformanceShaders.MPSImageDescriptor, kernel: MetalPerformanceShaders.MPSKernel, count: Swift.Int): MetalPerformanceShaders.MPSImage[];
}