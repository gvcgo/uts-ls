import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSCustomKernelSourceInfo{
    constructor();
    /**
     * @paramLabel kernelOrigin
     * @paramLabel kernelPhase
     * @paramLabel kernelSize
     * @paramLabel offset
     * @paramLabel stride
     * @paramLabel dilationRate
     * @paramLabel featureChannelOffset
     * @paramLabel featureChannels
     * @paramLabel imageArrayOffset
     * @paramLabel imageArraySize
     */
    constructor(kernelOrigin: Swift.SIMD2<Swift.Int16>, kernelPhase: Swift.SIMD2<Swift.UInt16>, kernelSize: Swift.SIMD2<Swift.UInt16>, offset: Swift.SIMD2<Swift.Int16>, stride: Swift.SIMD2<Swift.UInt16>, dilationRate: Swift.SIMD2<Swift.UInt16>, featureChannelOffset: Swift.UInt16, featureChannels: Swift.UInt16, imageArrayOffset: Swift.UInt16, imageArraySize: Swift.UInt16);
}