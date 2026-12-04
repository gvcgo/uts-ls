import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A matrix-vector multiplication kernel
 */
export class MPSMatrixVectorMultiplication extends MetalPerformanceShaders.MPSMatrixBinaryKernel{
    /**
     * @paramLabel device
     * @paramLabel transpose
     * @paramLabel rows
     * @paramLabel columns
     * @paramLabel alpha
     * @paramLabel beta
     */
    constructor(device: Metal.MTLDevice, transpose: Swift.Bool, rows: Swift.Int, columns: Swift.Int, alpha: Swift.Double, beta: Swift.Double);
    /**
     * @paramLabel device
     * @paramLabel rows
     * @paramLabel columns
     */
    constructor(device: Metal.MTLDevice, rows: Swift.Int, columns: Swift.Int);
    /**
     * @paramLabel commandBuffer
     * @paramLabel inputMatrix
     * @paramLabel inputVector
     * @paramLabel resultVector
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, inputMatrix: MetalPerformanceShaders.MPSMatrix, inputVector: MetalPerformanceShaders.MPSVector, resultVector: MetalPerformanceShaders.MPSVector): void;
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