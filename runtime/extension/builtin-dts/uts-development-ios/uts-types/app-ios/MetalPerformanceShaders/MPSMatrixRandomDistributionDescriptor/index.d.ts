import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSMatrixRandomDistributionDescriptor extends ObjectiveC.NSObject{
    distributionType: MetalPerformanceShaders.MPSMatrixRandomDistribution
    minimum: Swift.Float
    maximum: Swift.Float
    mean: Swift.Float
    standardDeviation: Swift.Float
    /**
     * @paramLabel withMinimum
     * @paramLabel maximum
     */
    static uniformDistributionDescriptor(withMinimum: Swift.Float, maximum: Swift.Float): MetalPerformanceShaders.MPSMatrixRandomDistributionDescriptor;
    /**
     * @paramLabel withMean
     * @paramLabel standardDeviation
     */
    static normalDistributionDescriptor(withMean: Swift.Float, standardDeviation: Swift.Float): MetalPerformanceShaders.MPSMatrixRandomDistributionDescriptor;
    /**
     * @paramLabel withMean
     * @paramLabel standardDeviation
     * @paramLabel minimum
     * @paramLabel maximum
     */
    static normalDistributionDescriptor(withMean: Swift.Float, standardDeviation: Swift.Float, minimum: Swift.Float, maximum: Swift.Float): MetalPerformanceShaders.MPSMatrixRandomDistributionDescriptor;
    static default(): MetalPerformanceShaders.MPSMatrixRandomDistributionDescriptor;
    constructor();
}