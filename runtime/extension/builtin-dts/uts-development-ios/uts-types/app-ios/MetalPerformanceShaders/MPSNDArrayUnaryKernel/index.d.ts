import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNDArrayUnaryKernel extends MetalPerformanceShaders.MPSNDArrayMultiaryKernel{
    offsets: MetalPerformanceShaders.MPSNDArrayOffsets
    edgeMode: MetalPerformanceShaders.MPSImageEdgeMode
    kernelSizes: MetalPerformanceShaders.MPSNDArraySizes
    strides: MetalPerformanceShaders.MPSNDArrayOffsets
    dilationRates: MetalPerformanceShaders.MPSNDArraySizes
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
     * @paramLabel sourceArray
     */
    encode(to: Metal.MTLCommandBuffer, sourceArray: MetalPerformanceShaders.MPSNDArray): MetalPerformanceShaders.MPSNDArray;
    /**
     * @paramLabel to
     * @paramLabel sourceArray
     * @paramLabel destinationArray
     */
    encode(to: Metal.MTLCommandBuffer, sourceArray: MetalPerformanceShaders.MPSNDArray, destinationArray: MetalPerformanceShaders.MPSNDArray): void;
    /**
     * @paramLabel to
     * @paramLabel sourceArray
     * @paramLabel resultState
     * @paramLabel outputStateIsTemporary
     */
    encode(to: Metal.MTLCommandBuffer, sourceArray: MetalPerformanceShaders.MPSNDArray, resultState: Swift.AutoreleasingUnsafeMutablePointer, outputStateIsTemporary: Swift.Bool): MetalPerformanceShaders.MPSNDArray;
    /**
     * @paramLabel to
     * @paramLabel sourceArray
     * @paramLabel resultState
     * @paramLabel destinationArray
     */
    encode(to: Metal.MTLCommandBuffer, sourceArray: MetalPerformanceShaders.MPSNDArray, resultState: MetalPerformanceShaders.MPSState, destinationArray: MetalPerformanceShaders.MPSNDArray): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}