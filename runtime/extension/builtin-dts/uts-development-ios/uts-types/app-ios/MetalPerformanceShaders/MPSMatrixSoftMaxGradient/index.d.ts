import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A gradient softmax kernel that operates on matrices.
 */
export class MPSMatrixSoftMaxGradient extends MetalPerformanceShaders.MPSMatrixBinaryKernel{
    sourceRows: Swift.Int
    sourceColumns: Swift.Int
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel to
     * @paramLabel gradientMatrix
     * @paramLabel forwardOutputMatrix
     * @paramLabel resultMatrix
     */
    encode(to: Metal.MTLCommandBuffer, gradientMatrix: MetalPerformanceShaders.MPSMatrix, forwardOutputMatrix: MetalPerformanceShaders.MPSMatrix, resultMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel with
     * @paramLabel device
     */
    copy(_with: ObjectiveC.NSZone, device: Metal.MTLDevice): MPSMatrixSoftMaxGradient;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}