import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * Options that define how statistics are calculated during batch normalization.
 */
export class MPSCNNBatchNormalizationFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static Default: MetalPerformanceShaders.MPSCNNBatchNormalizationFlags
    static CalculateStatisticsAutomatic: MetalPerformanceShaders.MPSCNNBatchNormalizationFlags
    static calculateStatisticsAlways: MetalPerformanceShaders.MPSCNNBatchNormalizationFlags
    static calculateStatisticsNever: MetalPerformanceShaders.MPSCNNBatchNormalizationFlags
    static calculateStatisticsMask: MetalPerformanceShaders.MPSCNNBatchNormalizationFlags
}