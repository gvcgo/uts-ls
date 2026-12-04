import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNDArrayBinaryKernel extends MetalPerformanceShaders.MPSNDArrayMultiaryKernel{
    primaryOffsets: MetalPerformanceShaders.MPSNDArrayOffsets
    primaryEdgeMode: MetalPerformanceShaders.MPSImageEdgeMode
    primaryKernelSizes: MetalPerformanceShaders.MPSNDArraySizes
    primaryStrides: MetalPerformanceShaders.MPSNDArrayOffsets
    primaryDilationRates: MetalPerformanceShaders.MPSNDArraySizes
    secondaryOffsets: MetalPerformanceShaders.MPSNDArrayOffsets
    secondaryEdgeMode: MetalPerformanceShaders.MPSImageEdgeMode
    secondaryKernelSizes: MetalPerformanceShaders.MPSNDArraySizes
    secondaryStrides: MetalPerformanceShaders.MPSNDArrayOffsets
    secondaryDilationRates: MetalPerformanceShaders.MPSNDArraySizes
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
     */
    encode(to: Metal.MTLCommandBuffer, primarySourceArray: MetalPerformanceShaders.MPSNDArray, secondarySourceArray: MetalPerformanceShaders.MPSNDArray): MetalPerformanceShaders.MPSNDArray;
    /**
     * @paramLabel to
     * @paramLabel primarySourceArray
     * @paramLabel secondarySourceArray
     * @paramLabel destinationArray
     */
    encode(to: Metal.MTLCommandBuffer, primarySourceArray: MetalPerformanceShaders.MPSNDArray, secondarySourceArray: MetalPerformanceShaders.MPSNDArray, destinationArray: MetalPerformanceShaders.MPSNDArray): void;
    /**
     * @paramLabel to
     * @paramLabel primarySourceArray
     * @paramLabel secondarySourceArray
     * @paramLabel resultState
     * @paramLabel outputStateIsTemporary
     */
    encode(to: Metal.MTLCommandBuffer, primarySourceArray: MetalPerformanceShaders.MPSNDArray, secondarySourceArray: MetalPerformanceShaders.MPSNDArray, resultState: Swift.AutoreleasingUnsafeMutablePointer, outputStateIsTemporary: Swift.Bool): MetalPerformanceShaders.MPSNDArray;
    /**
     * @paramLabel to
     * @paramLabel primarySourceArray
     * @paramLabel secondarySourceArray
     * @paramLabel resultState
     * @paramLabel destinationArray
     */
    encode(to: Metal.MTLCommandBuffer, primarySourceArray: MetalPerformanceShaders.MPSNDArray, secondarySourceArray: MetalPerformanceShaders.MPSNDArray, resultState: MetalPerformanceShaders.MPSState, destinationArray: MetalPerformanceShaders.MPSNDArray): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}