import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';

export class MPSGraphRandomOpDescriptor extends ObjectiveC.NSObject{
    distribution: MetalPerformanceShadersGraph.MPSGraphRandomDistribution
    dataType: MetalPerformanceShaders.MPSDataType
    min: Swift.Float
    max: Swift.Float
    minInteger: Swift.Int
    maxInteger: Swift.Int
    mean: Swift.Float
    standardDeviation: Swift.Float
    samplingMethod: MetalPerformanceShadersGraph.MPSGraphRandomNormalSamplingMethod
    /**
     * @paramLabel distribution
     * @paramLabel dataType
     */
    constructor(distribution: MetalPerformanceShadersGraph.MPSGraphRandomDistribution, dataType: MetalPerformanceShaders.MPSDataType);
    constructor();
}