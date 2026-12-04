import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A kernel for computing the solution of a linear system of equations using a triangular coefficient matrix.
 */
export class MPSMatrixSolveTriangular extends MetalPerformanceShaders.MPSMatrixBinaryKernel{
    /**
     * @paramLabel device
     * @paramLabel right
     * @paramLabel upper
     * @paramLabel transpose
     * @paramLabel unit
     * @paramLabel order
     * @paramLabel numberOfRightHandSides
     * @paramLabel alpha
     */
    constructor(device: Metal.MTLDevice, right: Swift.Bool, upper: Swift.Bool, transpose: Swift.Bool, unit: Swift.Bool, order: Swift.Int, numberOfRightHandSides: Swift.Int, alpha: Swift.Double);
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceMatrix
     * @paramLabel rightHandSideMatrix
     * @paramLabel solutionMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceMatrix: MetalPerformanceShaders.MPSMatrix, rightHandSideMatrix: MetalPerformanceShaders.MPSMatrix, solutionMatrix: MetalPerformanceShaders.MPSMatrix): void;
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