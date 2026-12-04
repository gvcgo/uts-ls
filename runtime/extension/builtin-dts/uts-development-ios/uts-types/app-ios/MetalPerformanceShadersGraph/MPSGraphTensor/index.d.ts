import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Foundation from 'Foundation';

export class MPSGraphTensor extends ObjectiveC.NSObject{
    shape: Foundation.NSNumber[]
    dataType: MetalPerformanceShaders.MPSDataType
    operation: MetalPerformanceShadersGraph.MPSGraphOperation
}