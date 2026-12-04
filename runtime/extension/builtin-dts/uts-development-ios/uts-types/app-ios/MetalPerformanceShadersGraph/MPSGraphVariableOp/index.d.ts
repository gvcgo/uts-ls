import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Foundation from 'Foundation';

export class MPSGraphVariableOp extends MetalPerformanceShadersGraph.MPSGraphOperation{
    shape: Foundation.NSNumber[]
    dataType: MetalPerformanceShaders.MPSDataType
}