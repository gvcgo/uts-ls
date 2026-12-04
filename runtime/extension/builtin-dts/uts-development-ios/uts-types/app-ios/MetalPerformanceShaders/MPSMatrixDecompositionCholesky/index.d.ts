import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A kernel for computing the Cholesky factorization of a matrix.
 */
export class MPSMatrixDecompositionCholesky extends MetalPerformanceShaders.MPSMatrixUnaryKernel{
    /**
     * @paramLabel device
     * @paramLabel lower
     * @paramLabel order
     */
    constructor(device: Metal.MTLDevice, lower: Swift.Bool, order: Swift.Int);
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceMatrix
     * @paramLabel resultMatrix
     * @paramLabel status
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceMatrix: MetalPerformanceShaders.MPSMatrix, resultMatrix: MetalPerformanceShaders.MPSMatrix, status: Metal.MTLBuffer): void;
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    constructor();
}