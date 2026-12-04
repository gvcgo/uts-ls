import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSMatrixRandomDistribution{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static default: MetalPerformanceShaders.MPSMatrixRandomDistribution
    static uniform: MetalPerformanceShaders.MPSMatrixRandomDistribution
    static normal: MetalPerformanceShaders.MPSMatrixRandomDistribution
}