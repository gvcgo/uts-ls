import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNDArrayMultiaryBase extends MetalPerformanceShaders.MPSKernel{
    /**
     * @paramLabel atSourceIndex
     */
    offsets(atSourceIndex: Swift.Int): MetalPerformanceShaders.MPSNDArrayOffsets;
    /**
     * @paramLabel atSourceIndex
     */
    edgeMode(atSourceIndex: Swift.Int): MetalPerformanceShaders.MPSImageEdgeMode;
    /**
     * @paramLabel forSourceIndex
     */
    kernelSizes(forSourceIndex: Swift.Int): MetalPerformanceShaders.MPSNDArraySizes;
    /**
     * @paramLabel forSourceIndex
     */
    strides(forSourceIndex: Swift.Int): MetalPerformanceShaders.MPSNDArrayOffsets;
    /**
     * @paramLabel forSourceIndex
     */
    dilationRates(forSourceIndex: Swift.Int): MetalPerformanceShaders.MPSNDArraySizes;
    destinationArrayAllocator: MetalPerformanceShaders.MPSNDArrayAllocator
    /**
     * @paramLabel device
     * @paramLabel sourceCount
     */
    constructor(device: Metal.MTLDevice, sourceCount: Swift.Int);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     */
    encode(_with: Foundation.NSCoder): void;
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSNDArrayMultiaryBase;
    /**
     * @paramLabel forSourceArrays
     * @paramLabel sourceStates
     * @paramLabel destinationArray
     */
    resultState(forSourceArrays: MetalPerformanceShaders.MPSNDArray[], sourceStates: MetalPerformanceShaders.MPSState[], destinationArray: MetalPerformanceShaders.MPSNDArray): MetalPerformanceShaders.MPSState;
    /**
     * @paramLabel forSourceArrays
     * @paramLabel sourceState
     */
    destinationArrayDescriptor(forSourceArrays: MetalPerformanceShaders.MPSNDArray[], sourceState: MetalPerformanceShaders.MPSState): MetalPerformanceShaders.MPSNDArrayDescriptor;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}