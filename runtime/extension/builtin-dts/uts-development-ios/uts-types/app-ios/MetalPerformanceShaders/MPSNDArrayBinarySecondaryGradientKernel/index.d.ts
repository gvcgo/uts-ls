import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNDArrayBinarySecondaryGradientKernel extends MetalPerformanceShaders.MPSNDArrayMultiaryGradientKernel{
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel to
     * @paramLabel primarySourceArray
     * @paramLabel secondarySourceArray
     * @paramLabel sourceGradient
     * @paramLabel gradientState
     */
    encode(to: Metal.MTLCommandBuffer, primarySourceArray: MetalPerformanceShaders.MPSNDArray, secondarySourceArray: MetalPerformanceShaders.MPSNDArray, sourceGradient: MetalPerformanceShaders.MPSNDArray, gradientState: MetalPerformanceShaders.MPSState): MetalPerformanceShaders.MPSNDArray;
    /**
     * @paramLabel to
     * @paramLabel primarySourceArray
     * @paramLabel secondarySourceArray
     * @paramLabel sourceGradient
     * @paramLabel gradientState
     * @paramLabel destinationArray
     */
    encode(to: Metal.MTLCommandBuffer, primarySourceArray: MetalPerformanceShaders.MPSNDArray, secondarySourceArray: MetalPerformanceShaders.MPSNDArray, sourceGradient: MetalPerformanceShaders.MPSNDArray, gradientState: MetalPerformanceShaders.MPSState, destinationArray: MetalPerformanceShaders.MPSNDArray): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}