import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A kernel for computing the LU factorization of a matrix using partial pivoting with row interchanges.
 */
export class MPSMatrixDecompositionLU extends MetalPerformanceShaders.MPSMatrixUnaryKernel{
    /**
     * @paramLabel device
     * @paramLabel rows
     * @paramLabel columns
     */
    constructor(device: Metal.MTLDevice, rows: Swift.Int, columns: Swift.Int);
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceMatrix
     * @paramLabel resultMatrix
     * @paramLabel pivotIndices
     * @paramLabel info
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceMatrix: MetalPerformanceShaders.MPSMatrix, resultMatrix: MetalPerformanceShaders.MPSMatrix, pivotIndices: MetalPerformanceShaders.MPSMatrix, info: Metal.MTLBuffer): void;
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