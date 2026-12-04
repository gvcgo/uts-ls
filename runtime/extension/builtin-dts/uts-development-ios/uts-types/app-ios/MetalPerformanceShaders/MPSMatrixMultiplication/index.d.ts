import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A matrix multiplication kernel.
 */
export class MPSMatrixMultiplication extends MetalPerformanceShaders.MPSKernel{
    /**
     * The origin of the result matrix.
     */
    resultMatrixOrigin: Metal.MTLOrigin
    /**
     * The origin of the left input matrix.
     */
    leftMatrixOrigin: Metal.MTLOrigin
    /**
     * The origin of the right input matrix.
     */
    rightMatrixOrigin: Metal.MTLOrigin
    batchStart: Swift.Int
    batchSize: Swift.Int
    /**
     * Initializes a matrix multiplication kernel.
     * @paramLabel device
     * @paramLabel transposeLeft
     * @paramLabel transposeRight
     * @paramLabel resultRows
     * @paramLabel resultColumns
     * @paramLabel interiorColumns
     * @paramLabel alpha
     * @paramLabel beta
     */
    constructor(device: Metal.MTLDevice, transposeLeft: Swift.Bool, transposeRight: Swift.Bool, resultRows: Swift.Int, resultColumns: Swift.Int, interiorColumns: Swift.Int, alpha: Swift.Double, beta: Swift.Double);
    /**
     * Initializes a matrix multiplication kernel.
     * @paramLabel device
     * @paramLabel resultRows
     * @paramLabel resultColumns
     * @paramLabel interiorColumns
     */
    constructor(device: Metal.MTLDevice, resultRows: Swift.Int, resultColumns: Swift.Int, interiorColumns: Swift.Int);
    /**
     * Encodes a matrix multiplication kernel to a command buffer.
     * @paramLabel commandBuffer
     * @paramLabel leftMatrix
     * @paramLabel rightMatrix
     * @paramLabel resultMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, leftMatrix: MetalPerformanceShaders.MPSMatrix, rightMatrix: MetalPerformanceShaders.MPSMatrix, resultMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * Initializes a matrix multiplication kernel.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a matrix multiplication kernel.
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * Initializes a matrix multiplication kernel.
     */
    constructor();
}