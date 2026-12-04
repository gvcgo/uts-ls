import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';

export class MPSGraphExecutable extends ObjectiveC.NSObject{
    options: MetalPerformanceShadersGraph.MPSGraphOptions
    feedTensors: MetalPerformanceShadersGraph.MPSGraphTensor[]
    targetTensors: MetalPerformanceShadersGraph.MPSGraphTensor[]
    /**
     * @paramLabel with
     * @paramLabel inputTypes
     * @paramLabel compilationDescriptor
     */
    specialize(_with: MetalPerformanceShadersGraph.MPSGraphDevice, inputTypes: MetalPerformanceShadersGraph.MPSGraphType[], compilationDescriptor: MetalPerformanceShadersGraph.MPSGraphCompilationDescriptor): void;
    /**
     * @paramLabel with
     * @paramLabel inputs
     * @paramLabel results
     * @paramLabel executionDescriptor
     */
    run(_with: Metal.MTLCommandQueue, inputs: MetalPerformanceShadersGraph.MPSGraphTensorData[], results: MetalPerformanceShadersGraph.MPSGraphTensorData[], executionDescriptor: MetalPerformanceShadersGraph.MPSGraphExecutableExecutionDescriptor): MetalPerformanceShadersGraph.MPSGraphTensorData[];
    /**
     * @paramLabel with
     * @paramLabel inputs
     * @paramLabel results
     * @paramLabel executionDescriptor
     */
    runAsync(_with: Metal.MTLCommandQueue, inputs: MetalPerformanceShadersGraph.MPSGraphTensorData[], results: MetalPerformanceShadersGraph.MPSGraphTensorData[], executionDescriptor: MetalPerformanceShadersGraph.MPSGraphExecutableExecutionDescriptor): MetalPerformanceShadersGraph.MPSGraphTensorData[];
    /**
     * @paramLabel to
     * @paramLabel inputs
     * @paramLabel results
     * @paramLabel executionDescriptor
     */
    encode(to: MetalPerformanceShaders.MPSCommandBuffer, inputs: MetalPerformanceShadersGraph.MPSGraphTensorData[], results: MetalPerformanceShadersGraph.MPSGraphTensorData[], executionDescriptor: MetalPerformanceShadersGraph.MPSGraphExecutableExecutionDescriptor): MetalPerformanceShadersGraph.MPSGraphTensorData[];
    constructor();
}