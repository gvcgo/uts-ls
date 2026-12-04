import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';

export class MPSGraphCreateSparseOpDescriptor extends ObjectiveC.NSObject{
    sparseStorageType: MetalPerformanceShadersGraph.MPSGraphSparseStorageType
    dataType: MetalPerformanceShaders.MPSDataType
    /**
     * @paramLabel descriptorWithStorageType
     * @paramLabel dataType
     */
    static sparseDescriptor(descriptorWithStorageType: MetalPerformanceShadersGraph.MPSGraphSparseStorageType, dataType: MetalPerformanceShaders.MPSDataType): MPSGraphCreateSparseOpDescriptor;
    constructor();
}