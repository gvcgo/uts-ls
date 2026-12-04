import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSCustomKernelInfo{
    constructor();
    /**
     * @paramLabel clipOrigin
     * @paramLabel clipSize
     * @paramLabel destinationFeatureChannels
     * @paramLabel destImageArraySize
     * @paramLabel sourceImageCount
     * @paramLabel threadgroupSize
     * @paramLabel subbatchIndex
     * @paramLabel subbatchStride
     * @paramLabel idiv
     */
    constructor(clipOrigin: Swift.SIMD4<Swift.UInt16>, clipSize: Swift.SIMD4<Swift.UInt16>, destinationFeatureChannels: Swift.UInt16, destImageArraySize: Swift.UInt16, sourceImageCount: Swift.UInt16, threadgroupSize: Swift.UInt16, subbatchIndex: Swift.UInt16, subbatchStride: Swift.UInt16, idiv: MetalPerformanceShaders.MPSIntegerDivisionParams);
}