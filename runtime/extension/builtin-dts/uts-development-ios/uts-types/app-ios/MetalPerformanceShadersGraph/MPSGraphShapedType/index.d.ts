import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Foundation from 'Foundation';

export class MPSGraphShapedType extends MetalPerformanceShadersGraph.MPSGraphType{
    shape: Foundation.NSNumber[]
    dataType: MetalPerformanceShaders.MPSDataType
    /**
     * @paramLabel shape
     * @paramLabel dataType
     */
    constructor(shape: Foundation.NSNumber[], dataType: MetalPerformanceShaders.MPSDataType);
    /**
     * @paramLabel to
     */
    isEqual(to: MetalPerformanceShadersGraph.MPSGraphShapedType): Swift.Bool;
    constructor();
}