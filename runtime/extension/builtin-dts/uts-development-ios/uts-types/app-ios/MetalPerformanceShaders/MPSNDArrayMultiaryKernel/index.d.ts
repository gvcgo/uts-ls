import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSNDArrayMultiaryKernel extends MetalPerformanceShaders.MPSNDArrayMultiaryBase{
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
     * @paramLabel to
     * @paramLabel sourceArrays
     */
    encode(to: Metal.MTLCommandBuffer, sourceArrays: MetalPerformanceShaders.MPSNDArray[]): MetalPerformanceShaders.MPSNDArray;
    /**
     * @paramLabel to
     * @paramLabel sourceArrays
     * @paramLabel destinationArray
     */
    encode(to: Metal.MTLCommandBuffer, sourceArrays: MetalPerformanceShaders.MPSNDArray[], destinationArray: MetalPerformanceShaders.MPSNDArray): void;
    /**
     * @paramLabel to
     * @paramLabel sourceArrays
     * @paramLabel resultState
     * @paramLabel outputStateIsTemporary
     */
    encode(to: Metal.MTLCommandBuffer, sourceArrays: MetalPerformanceShaders.MPSNDArray[], resultState: Swift.AutoreleasingUnsafeMutablePointer, outputStateIsTemporary: Swift.Bool): MetalPerformanceShaders.MPSNDArray;
    /**
     * @paramLabel to
     * @paramLabel sourceArrays
     * @paramLabel resultState
     * @paramLabel destinationArray
     */
    encode(to: Metal.MTLCommandBuffer, sourceArrays: MetalPerformanceShaders.MPSNDArray[], resultState: MetalPerformanceShaders.MPSState, destinationArray: MetalPerformanceShaders.MPSNDArray): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}