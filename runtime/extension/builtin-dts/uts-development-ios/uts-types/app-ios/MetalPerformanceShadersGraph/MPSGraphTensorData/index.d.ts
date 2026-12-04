import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShadersGraph from 'MetalPerformanceShadersGraph';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Foundation from 'Foundation';

export class MPSGraphTensorData extends ObjectiveC.NSObject{
    shape: Foundation.NSNumber[]
    dataType: MetalPerformanceShaders.MPSDataType
    device: MetalPerformanceShadersGraph.MPSGraphDevice
    /**
     * @paramLabel device
     * @paramLabel data
     * @paramLabel shape
     * @paramLabel dataType
     */
    constructor(device: MetalPerformanceShadersGraph.MPSGraphDevice, data: Foundation.Data, shape: Foundation.NSNumber[], dataType: MetalPerformanceShaders.MPSDataType);
    /**
     * @paramLabel _
     * @paramLabel shape
     * @paramLabel dataType
     */
    constructor(param1: Metal.MTLBuffer, shape: Foundation.NSNumber[], dataType: MetalPerformanceShaders.MPSDataType);
    /**
     * @paramLabel _
     * @paramLabel shape
     * @paramLabel dataType
     * @paramLabel rowBytes
     */
    constructor(param1: Metal.MTLBuffer, shape: Foundation.NSNumber[], dataType: MetalPerformanceShaders.MPSDataType, rowBytes: Swift.Int);
    /**
     * @paramLabel _
     */
    constructor(param1: MetalPerformanceShaders.MPSMatrix);
    /**
     * @paramLabel _
     * @paramLabel rank
     */
    constructor(param1: MetalPerformanceShaders.MPSMatrix, rank: Swift.Int);
    /**
     * @paramLabel _
     */
    constructor(param1: MetalPerformanceShaders.MPSVector);
    /**
     * @paramLabel _
     * @paramLabel rank
     */
    constructor(param1: MetalPerformanceShaders.MPSVector, rank: Swift.Int);
    /**
     * @paramLabel _
     */
    constructor(param1: MetalPerformanceShaders.MPSNDArray);
    /**
     * @paramLabel _
     */
    constructor(param1: MetalPerformanceShaders.MPSImage[]);
    mpsndarray(): MetalPerformanceShaders.MPSNDArray;
    constructor();
}