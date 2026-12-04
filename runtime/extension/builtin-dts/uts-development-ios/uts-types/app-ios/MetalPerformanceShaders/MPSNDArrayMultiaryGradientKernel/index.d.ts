import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNDArrayMultiaryGradientKernel extends MetalPerformanceShaders.MPSNDArrayMultiaryBase{
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel device
     * @paramLabel sourceCount
     * @paramLabel sourceGradientIndex
     */
    constructor(device: Metal.MTLDevice, sourceCount: Swift.Int, sourceGradientIndex: Swift.Int);
    /**
     * @paramLabel to
     * @paramLabel sourceArrays
     * @paramLabel sourceGradient
     * @paramLabel gradientState
     */
    encode(to: Metal.MTLCommandBuffer, sourceArrays: MetalPerformanceShaders.MPSNDArray[], sourceGradient: MetalPerformanceShaders.MPSNDArray, gradientState: MetalPerformanceShaders.MPSState): MetalPerformanceShaders.MPSNDArray;
    /**
     * @paramLabel to
     * @paramLabel sourceArrays
     * @paramLabel sourceGradient
     * @paramLabel gradientState
     * @paramLabel destinationArray
     */
    encode(to: Metal.MTLCommandBuffer, sourceArrays: MetalPerformanceShaders.MPSNDArray[], sourceGradient: MetalPerformanceShaders.MPSNDArray, gradientState: MetalPerformanceShaders.MPSState, destinationArray: MetalPerformanceShaders.MPSNDArray): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}