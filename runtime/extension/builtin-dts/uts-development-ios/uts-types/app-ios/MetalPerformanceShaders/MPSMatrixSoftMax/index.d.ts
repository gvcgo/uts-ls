import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A softmax kernel that operates on matrices.
 */
export class MPSMatrixSoftMax extends MetalPerformanceShaders.MPSMatrixUnaryKernel{
    sourceRows: Swift.Int
    sourceColumns: Swift.Int
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel commandBuffer
     * @paramLabel inputMatrix
     * @paramLabel resultMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputMatrix: MetalPerformanceShaders.MPSMatrix, resultMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSMatrixSoftMax;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}