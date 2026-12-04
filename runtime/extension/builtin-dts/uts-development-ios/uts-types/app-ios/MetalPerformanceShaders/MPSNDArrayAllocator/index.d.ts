import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export interface MPSNDArrayAllocator<MPSNDArrayAllocator> extends NSCopying, NSSecureCoding, NSCoding, NSObjectProtocol{
    /**
     * @paramLabel for
     * @paramLabel arrayDescriptor
     * @paramLabel kernel
     */
    array<MPSNDArrayAllocator>(_for: Metal.MTLCommandBuffer, arrayDescriptor: MetalPerformanceShaders.MPSNDArrayDescriptor, kernel: MetalPerformanceShaders.MPSKernel): MetalPerformanceShaders.MPSNDArray;
}