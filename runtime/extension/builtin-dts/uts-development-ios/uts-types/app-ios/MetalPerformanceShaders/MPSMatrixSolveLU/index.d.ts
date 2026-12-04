import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A kernel for computing the solution of a linear system of equations using an LU factorization.
 */
export class MPSMatrixSolveLU extends MetalPerformanceShaders.MPSMatrixBinaryKernel{
    /**
     * @paramLabel device
     * @paramLabel transpose
     * @paramLabel order
     * @paramLabel numberOfRightHandSides
     */
    constructor(device: Metal.MTLDevice, transpose: Swift.Bool, order: Swift.Int, numberOfRightHandSides: Swift.Int);
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceMatrix
     * @paramLabel rightHandSideMatrix
     * @paramLabel pivotIndices
     * @paramLabel solutionMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceMatrix: MetalPerformanceShaders.MPSMatrix, rightHandSideMatrix: MetalPerformanceShaders.MPSMatrix, pivotIndices: MetalPerformanceShaders.MPSMatrix, solutionMatrix: MetalPerformanceShaders.MPSMatrix): void;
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