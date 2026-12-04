import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNNComparisonType{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static equal: MetalPerformanceShaders.MPSNNComparisonType
    static notEqual: MetalPerformanceShaders.MPSNNComparisonType
    static less: MetalPerformanceShaders.MPSNNComparisonType
    static lessOrEqual: MetalPerformanceShaders.MPSNNComparisonType
    static greater: MetalPerformanceShaders.MPSNNComparisonType
    static greaterOrEqual: MetalPerformanceShaders.MPSNNComparisonType
}